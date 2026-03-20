// app/(tabs)/create.tsx
// Flow: Gallery → Preview (Add Post) → Edit OR Text

import { Colors } from '@/constants/Colors';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import * as MediaLibrary from 'expo-media-library';
import { router } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useCallback, useEffect, useState } from 'react';
import {
    Alert,
    Dimensions,
    FlatList,
    Image,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

const { width: W, height: H } = Dimensions.get('window');
const CELL = (W - 4) / 3;

// ── Types ──────────────────────────────────────────────────
type Screen = 'gallery' | 'preview' | 'edit' | 'text';
type EditTab = 'Crop' | 'Rotate' | 'Effects' | 'Filters';
type MediaTab = 'All' | 'Videos' | 'Photos' | 'Live Photos';

interface Asset {
    id: string;
    uri: string;
    duration?: number | null;
    mediaType?: string;
}

// ── Constants ──────────────────────────────────────────────
const FILTERS = [
    { name: 'Normal', tint: '' },
    { name: 'Warm', tint: 'rgba(255,140,40,0.28)' },
    { name: 'Cool', tint: 'rgba(40,90,255,0.28)' },
    { name: 'B&W', tint: 'rgba(10,10,10,0.55)' },
    { name: 'Fade', tint: 'rgba(255,255,255,0.22)' },
    { name: 'Vivid', tint: 'rgba(230,0,90,0.18)' },
    { name: 'Dusk', tint: 'rgba(80,0,120,0.28)' },
    { name: 'Matte', tint: 'rgba(200,200,200,0.22)' },
];

const RATIOS = ['1:1', '4:5', '16:9', '9:16', '3:4', '8:10'];

const FONTS = [
    { name: 'Default', style: {} },
    { name: 'Gothic', style: { fontWeight: '900' as const } },
    { name: 'Aesthetic', style: { fontStyle: 'italic' as const } },
    { name: 'GRAFFITI', style: { letterSpacing: 3, textTransform: 'uppercase' as const } },
];

const TEXT_COLORS = [
    '#ffffff', '#000000', '#EF4444', '#F59E0B',
    '#22C55E', '#3B82F6', '#A78BFA', '#F472B6',
];

// ── Main ───────────────────────────────────────────────────
export default function CreateScreen() {
    const [screen, setScreen] = useState<Screen>('gallery');
    const [assets, setAssets] = useState<Asset[]>([]);
    const [hasNext, setHasNext] = useState(false);
    const [cursor, setCursor] = useState<string | undefined>();
    const [loading, setLoading] = useState(false);
    const [mediaTab, setMediaTab] = useState<MediaTab>('All');
    const [selected, setSelected] = useState<Asset | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    // Preview pills
    const [duration, setDuration] = useState('Photo');

    // Edit
    const [editTab, setEditTab] = useState<EditTab>('Crop');
    const [cropRatio, setCropRatio] = useState('1:1');
    const [activeFilter, setActiveFilter] = useState('Normal');
    const [brightness, setBrightness] = useState(0.55);

    // Text
    const [overlayText, setOverlayText] = useState('');
    const [textColor, setTextColor] = useState('#ffffff');
    const [selFont, setSelFont] = useState(0);
    const [showColors, setShowColors] = useState(false);

    // Video player
    const videoPlayer = useVideoPlayer(
        selected?.mediaType === 'video' ? selected.uri : '',
        p => { p.loop = true; p.pause(); }
    );

    useEffect(() => { loadGallery(true); }, []);

    const loadGallery = useCallback(async (fresh = false) => {
        if (loading) return;
        setLoading(true);
        const { status } = await MediaLibrary.requestPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission needed', 'BigMarv needs access to your photos and videos.');
            setLoading(false);
            return;
        }
        const opts = {
            first: 30,
            mediaType: ['photo', 'video'] as MediaLibrary.MediaTypeValue[],
            sortBy: MediaLibrary.SortBy.creationTime,
            ...((!fresh && cursor) ? { after: cursor } : {}),
        };
        const page = await MediaLibrary.getAssetsAsync(opts);

        // Resolve ph:// URIs on iOS
        const resolved: Asset[] = await Promise.all(
            page.assets.map(async (a) => {
                let uri = a.uri;
                if (Platform.OS === 'ios' && a.uri.startsWith('ph://')) {
                    try {
                        const info = await MediaLibrary.getAssetInfoAsync(a.id);
                        uri = info.localUri ?? a.uri;
                    } catch { }
                }
                return { id: a.id, uri, duration: a.duration, mediaType: a.mediaType };
            })
        );

        setAssets(fresh ? resolved : prev => [...prev, ...resolved]);
        setHasNext(page.hasNextPage);
        setCursor(page.endCursor);
        setLoading(false);
    }, [loading, cursor]);

    const fmtDur = (sec?: number | null) => {
        if (!sec || sec < 1) return null;
        const m = Math.floor(sec / 60);
        const s = Math.round(sec % 60);
        return `${m}:${String(s).padStart(2, '0')}`;
    };

    const handleSelect = (item: Asset) => {
        setSelected(item);
        setIsPlaying(false);
        setScreen('preview');
    };

    const togglePlay = () => {
        if (!videoPlayer) return;
        if (isPlaying) { videoPlayer.pause(); setIsPlaying(false); }
        else { videoPlayer.play(); setIsPlaying(true); }
    };

    const filterTint = FILTERS.find(f => f.name === activeFilter)?.tint ?? '';

    // ════════════════════════════════════════════════════
    // GALLERY SCREEN
    // ════════════════════════════════════════════════════
    if (screen === 'gallery') {
        return (
            <View style={gs.root}>
                {/* Handle */}
                <SafeAreaView style={gs.safeTop}>
                    <View style={gs.handle} />
                    {/* Recents pill */}
                    <View style={gs.topRow}>
                        <TouchableOpacity style={gs.recentPill}>
                            <Text style={gs.recentTxt}>Recents</Text>
                            <ChevronDownIcon />
                        </TouchableOpacity>
                    </View>
                    {/* Media type tabs */}
                    <View style={gs.tabRow}>
                        {(['All', 'Videos', 'Photos', 'Live Photos'] as MediaTab[]).map(t => (
                            <TouchableOpacity
                                key={t}
                                style={[gs.tab, mediaTab === t && gs.tabOn]}
                                onPress={() => setMediaTab(t)}
                            >
                                <Text style={[gs.tabTxt, mediaTab === t && gs.tabTxtOn]}>{t}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </SafeAreaView>

                {/* Grid */}
                <FlatList
                    data={assets}
                    numColumns={3}
                    keyExtractor={a => a.id}
                    onEndReached={() => hasNext && loadGallery()}
                    onEndReachedThreshold={0.4}
                    contentContainerStyle={gs.gridContent}
                    renderItem={({ item }) => {
                        const sel = selected?.id === item.id;
                        const dur = fmtDur(item.duration);
                        return (
                            <TouchableOpacity
                                style={{ width: CELL, height: CELL, margin: 1 }}
                                onPress={() => handleSelect(item)}
                                activeOpacity={0.8}
                            >
                                <Image
                                    source={{ uri: item.uri }}
                                    style={gs.thumb}
                                    resizeMode="cover"
                                />
                                {/* Video duration badge */}
                                {dur && (
                                    <View style={gs.durBadge}>
                                        <Text style={gs.durTxt}>{dur}</Text>
                                    </View>
                                )}
                                {/* Select circle */}
                                <View style={[gs.selCircle, sel && gs.selCircleOn]}>
                                    {sel && <Text style={gs.selCheck}>✓</Text>}
                                </View>
                            </TouchableOpacity>
                        );
                    }}
                    ListEmptyComponent={
                        <Text style={gs.empty}>{loading ? 'Loading…' : 'No media found'}</Text>
                    }
                />

                {/* Bottom bar */}
                <SafeAreaView style={gs.bottomBar}>
                    <TouchableOpacity style={gs.bottomBtn} onPress={() => router.back()}>
                        <CameraTabIcon />
                    </TouchableOpacity>
                    <TouchableOpacity style={gs.bottomBtn}>
                        <GridTabIcon />
                    </TouchableOpacity>
                    <TouchableOpacity style={gs.bottomBtn}>
                        <LayersTabIcon />
                    </TouchableOpacity>
                </SafeAreaView>
            </View>
        );
    }

    // ════════════════════════════════════════════════════
    // PREVIEW / ADD POST SCREEN
    // ════════════════════════════════════════════════════
    if (screen === 'preview' && selected) {
        const isVideo = selected.mediaType === 'video';
        return (
            <View style={pv.root}>
                {/* Full screen media */}
                {isVideo ? (
                    <VideoView
                        player={videoPlayer}
                        style={StyleSheet.absoluteFillObject}
                        contentFit="cover"
                        nativeControls={false}
                    />
                ) : (
                    <Image
                        source={{ uri: selected.uri }}
                        style={StyleSheet.absoluteFillObject}
                        resizeMode="cover"
                    />
                )}

                {/* Video play/pause overlay — always shows thumbnail until played */}
                {isVideo && !isPlaying && (
                    <TouchableOpacity
                        style={pv.playOverlay}
                        onPress={togglePlay}
                        activeOpacity={1}
                    >
                        <View style={pv.playBtn}>
                            <PlayIcon />
                        </View>
                    </TouchableOpacity>
                )}
                {isVideo && isPlaying && (
                    <TouchableOpacity
                        style={StyleSheet.absoluteFillObject}
                        onPress={togglePlay}
                        activeOpacity={1}
                    />
                )}

                <SafeAreaView style={pv.safeArea} pointerEvents="box-none">
                    {/* Add Sound */}
                    <View style={pv.topRow}>
                        <TouchableOpacity style={pv.addSoundBtn}>
                            <Text style={pv.addSoundTxt}>+ Add Sound</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Timer */}
                    <Text style={pv.timerTxt}>00:45 / 01:00</Text>

                    {/* Right sidebar */}
                    <View style={pv.sidebar}>
                        <TouchableOpacity style={pv.sideBtn} onPress={() => setScreen('text')}>
                            <Text style={pv.sideBtnIcon}>Tt</Text>
                            <Text style={pv.sideBtnLabel}>Texts</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={pv.sideBtn} onPress={() => setScreen('edit')}>
                            <EditIcon />
                            <Text style={pv.sideBtnLabel}>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={pv.sideBtn}>
                            <TimerIcon />
                            <Text style={pv.sideBtnLabel}>Timer</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={pv.sideBtn}>
                            <FlashIcon />
                            <Text style={pv.sideBtnLabel}>Flash</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={{ flex: 1 }} />

                    {/* Bottom controls */}
                    <View style={pv.bottomSection}>
                        {/* Mode pills: 60s 30s 15s Photo Text */}
                        <View style={pv.pillRow}>
                            {['60s', '30s', '15s', 'Photo', 'Text'].map(p => (
                                <TouchableOpacity
                                    key={p}
                                    style={[pv.pill, duration === p && pv.pillOn]}
                                    onPress={() => setDuration(p)}
                                >
                                    <Text style={[pv.pillTxt, duration === p && pv.pillTxtOn]}>{p}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Controls row: back-to-gallery | post button | upload */}
                        <View style={pv.controlRow}>
                            {/* Back to gallery */}
                            <TouchableOpacity style={pv.ctrlBtn} onPress={() => setScreen('gallery')}>
                                <BackGalleryIcon />
                            </TouchableOpacity>

                            {/* Post / confirm button */}
                            <TouchableOpacity style={pv.postBtn}>
                                <View style={pv.postBtnInner} />
                            </TouchableOpacity>

                            {/* Upload thumbnail */}
                            <TouchableOpacity style={pv.uploadCell} onPress={() => setScreen('gallery')}>
                                <Image source={{ uri: selected.uri }} style={pv.uploadThumb} />
                                <Text style={pv.uploadLabel}>Upload</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </SafeAreaView>
            </View>
        );
    }

    // ════════════════════════════════════════════════════
    // EDIT SCREEN
    // ════════════════════════════════════════════════════
    if (screen === 'edit' && selected) {
        return (
            <View style={ed.root}>
                <SafeAreaView style={{ flex: 1 }}>
                    {/* Header */}
                    <View style={ed.header}>
                        <TouchableOpacity onPress={() => setScreen('preview')}>
                            <Text style={ed.cancel}>Cancel</Text>
                        </TouchableOpacity>
                        <Text style={ed.title}>Edit</Text>
                        <TouchableOpacity style={ed.doneBtn} onPress={() => setScreen('preview')}>
                            <Text style={ed.doneTxt}>Done</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Image with overlays */}
                    <View style={ed.imgWrapper}>
                        <Image
                            source={{ uri: selected.uri }}
                            style={ed.img}
                            resizeMode="cover"
                        />
                        {/* Filter tint */}
                        {filterTint !== '' && (
                            <View
                                style={[StyleSheet.absoluteFillObject, { backgroundColor: filterTint }]}
                                pointerEvents="none"
                            />
                        )}
                        {/* Crop grid */}
                        {editTab === 'Crop' && (
                            <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
                                <Svg width="100%" height="100%" viewBox="0 0 300 380">
                                    <Line x1="100" y1="0" x2="100" y2="380" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                                    <Line x1="200" y1="0" x2="200" y2="380" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                                    <Line x1="0" y1="127" x2="300" y2="127" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                                    <Line x1="0" y1="254" x2="300" y2="254" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                                    <Rect x="1" y="1" width="298" height="378" stroke="white" strokeWidth="1.5" fill="none" />
                                </Svg>
                                {/* 4 white circle corner handles */}
                                <View style={[ed.corner, { top: -6, left: -6 }]} />
                                <View style={[ed.corner, { top: -6, right: -6 }]} />
                                <View style={[ed.corner, { bottom: -6, left: -6 }]} />
                                <View style={[ed.corner, { bottom: -6, right: -6 }]} />
                            </View>
                        )}
                        {/* Undo / Redo */}
                        <View style={ed.undoRow}>
                            <TouchableOpacity style={ed.undoBtn}><Text style={ed.undoTxt}>↩</Text></TouchableOpacity>
                            <TouchableOpacity style={ed.undoBtn}><Text style={ed.undoTxt}>↪</Text></TouchableOpacity>
                        </View>
                    </View>

                    {/* Tool panel */}
                    <View style={ed.panel}>
                        {/* ── Crop: ratio pills ── */}
                        {editTab === 'Crop' && (
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={ed.toolContent}
                            >
                                {/* Free crop icon */}
                                <TouchableOpacity
                                    style={[ed.ratioCell, cropRatio === 'free' && ed.ratioCellOn]}
                                    onPress={() => setCropRatio('free')}
                                >
                                    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                                        <Rect x="3" y="3" width="18" height="18"
                                            stroke={cropRatio === 'free' ? '#fff' : 'rgba(255,255,255,0.5)'}
                                            strokeWidth="2" fill="none" />
                                    </Svg>
                                </TouchableOpacity>
                                {RATIOS.map(r => (
                                    <TouchableOpacity
                                        key={r}
                                        style={[ed.ratioCell, cropRatio === r && ed.ratioCellOn]}
                                        onPress={() => setCropRatio(r)}
                                    >
                                        <Text style={[ed.ratioTxt, cropRatio === r && ed.ratioTxtOn]}>{r}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        )}

                        {/* ── Rotate ── */}
                        {editTab === 'Rotate' && (
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={ed.toolContent}
                            >
                                {[{ l: 'None', i: '○' }, { l: 'Left', i: '↺' }, { l: 'Right', i: '↻' }, { l: 'Horizontal', i: '↔' }, { l: 'Vertical', i: '↕' }].map(r => (
                                    <TouchableOpacity key={r.l} style={ed.rotCell}>
                                        <Text style={ed.rotIcon}>{r.i}</Text>
                                        <Text style={ed.rotLabel}>{r.l}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        )}

                        {/* ── Effects ── */}
                        {editTab === 'Effects' && (
                            <View style={ed.effectsWrap}>
                                {/* Slider */}
                                <View style={ed.fxSliderRow}>
                                    <View style={ed.fxTrack}>
                                        <View style={[ed.fxFill, { width: `${brightness * 100}%` }]} />
                                        <View style={[ed.fxThumb, { left: `${brightness * 100 - 3}%` }]} />
                                    </View>
                                </View>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={ed.toolContent}>
                                    {['Brightness', 'Contrast', 'Clarity', 'Saturation', 'Highlights'].map((e, i) => (
                                        <TouchableOpacity key={e} style={ed.fxBtn}>
                                            <Text style={ed.fxIcon}>{['☀', '◑', '◈', '◍', '✦'][i]}</Text>
                                            <Text style={[ed.fxLabel, i === 3 && { color: Colors.primary }]}>{e}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>
                        )}

                        {/* ── Filters ── */}
                        {editTab === 'Filters' && (
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={ed.toolContent}
                            >
                                {FILTERS.map(f => (
                                    <TouchableOpacity
                                        key={f.name}
                                        style={ed.filterCell}
                                        onPress={() => setActiveFilter(f.name)}
                                    >
                                        <View style={ed.filterThumbWrap}>
                                            <Image source={{ uri: selected.uri }} style={ed.filterThumb} />
                                            {f.tint !== '' && (
                                                <View style={[StyleSheet.absoluteFillObject, { backgroundColor: f.tint, borderRadius: 8 }]} />
                                            )}
                                            {activeFilter === f.name && <View style={ed.filterSel} />}
                                        </View>
                                        <Text style={[ed.filterName, activeFilter === f.name && { color: Colors.primary }]}>
                                            {f.name}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        )}

                        {/* ── Edit tab bar ── */}
                        <View style={ed.tabBar}>
                            {(['Crop', 'Rotate', 'Effects', 'Filters'] as EditTab[]).map(t => (
                                <TouchableOpacity
                                    key={t}
                                    style={ed.tabItem}
                                    onPress={() => setEditTab(t)}
                                >
                                    <View style={{ height: 22, justifyContent: 'center' }}>
                                        {t === 'Crop' && <CropIcon active={editTab === t} />}
                                        {t === 'Rotate' && <RotateIcon active={editTab === t} />}
                                        {t === 'Effects' && <EffectsIcon active={editTab === t} />}
                                        {t === 'Filters' && <FiltersIcon active={editTab === t} />}
                                    </View>
                                    <Text style={[ed.tabLabel, editTab === t && ed.tabLabelOn]}>{t}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </SafeAreaView>
            </View>
        );
    }

    // ════════════════════════════════════════════════════
    // TEXT SCREEN
    // ════════════════════════════════════════════════════
    if (screen === 'text' && selected) {
        const font = FONTS[selFont];
        return (
            <View style={{ flex: 1, backgroundColor: '#000' }}>
                {/* Background media */}
                <Image
                    source={{ uri: selected.uri }}
                    style={StyleSheet.absoluteFillObject}
                    resizeMode="cover"
                />
                {/* Dark overlay */}
                <View
                    style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(0,0,0,0.38)' }]}
                    pointerEvents="none"
                />

                <SafeAreaView style={{ flex: 1 }}>
                    {/* Add Sound */}
                    <View style={tx.topRow}>
                        <TouchableOpacity style={tx.addSoundBtn}>
                            <Text style={tx.addSoundTxt}>+ Add Sound</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Right sidebar */}
                    <View style={tx.sidebar}>
                        <TouchableOpacity style={tx.sideBtn}>
                            <Text style={tx.sideBtnIcon}>Tt</Text>
                            <Text style={tx.sideBtnLabel}>Texts</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={tx.sideBtn} onPress={() => setScreen('edit')}>
                            <EditIcon />
                            <Text style={tx.sideBtnLabel}>Edit</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Text on image */}
                    <View style={tx.textArea} pointerEvents="none">
                        <Text style={[tx.overlayTxt, { color: textColor }, font.style]}>
                            {overlayText || 'Dom'}
                        </Text>
                    </View>

                    {/* Red dot */}
                    <View style={tx.redDot} />

                    {/* Bottom keyboard area */}
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    >
                        <View style={tx.bottomArea}>
                            {/* Color picker */}
                            {showColors && (
                                <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    style={tx.colorRow}
                                >
                                    {TEXT_COLORS.map(c => (
                                        <TouchableOpacity
                                            key={c}
                                            style={[tx.colorDot, { backgroundColor: c }, textColor === c && tx.colorDotOn]}
                                            onPress={() => setTextColor(c)}
                                        />
                                    ))}
                                </ScrollView>
                            )}

                            {/* Font chips */}
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                style={tx.fontRow}
                            >
                                {FONTS.map((f, i) => (
                                    <TouchableOpacity
                                        key={f.name}
                                        style={[tx.fontChip, selFont === i && tx.fontChipOn]}
                                        onPress={() => setSelFont(i)}
                                    >
                                        <Text style={[tx.fontChipTxt, selFont === i && tx.fontChipTxtOn, f.style]}>
                                            {f.name}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>

                            {/* Input row */}
                            <View style={tx.inputRow}>
                                <TouchableOpacity style={tx.menuBtn}>
                                    <Text style={tx.menuTxt}>☰</Text>
                                </TouchableOpacity>
                                <TextInput
                                    style={tx.input}
                                    value={overlayText}
                                    onChangeText={setOverlayText}
                                    placeholder="Add text..."
                                    placeholderTextColor="rgba(255,255,255,0.35)"
                                    autoFocus
                                    returnKeyType="done"
                                    onSubmitEditing={() => setScreen('preview')}
                                />
                                <TouchableOpacity
                                    style={[tx.colorPreview, { backgroundColor: textColor }]}
                                    onPress={() => setShowColors(v => !v)}
                                />
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </View>
        );
    }

    return null;
}

// ─────────────────────────────────────────────────────────
// SVG ICONS
// ─────────────────────────────────────────────────────────
const IC = 'rgba(255,255,255,0.88)';

const ChevronDownIcon = () => (
    <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
        <Path d="M6 9l6 6 6-6" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </Svg>
);
const CameraTabIcon = () => (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke={IC} strokeWidth={1.8} />
        <Circle cx="12" cy="13" r="4" stroke={IC} strokeWidth={1.8} />
    </Svg>
);
const GridTabIcon = () => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Rect x="3" y="3" width="7" height="7" rx="1" stroke={IC} strokeWidth={1.8} />
        <Rect x="14" y="3" width="7" height="7" rx="1" stroke={IC} strokeWidth={1.8} />
        <Rect x="3" y="14" width="7" height="7" rx="1" stroke={IC} strokeWidth={1.8} />
        <Rect x="14" y="14" width="7" height="7" rx="1" stroke={IC} strokeWidth={1.8} />
    </Svg>
);
const LayersTabIcon = () => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);
const PlayIcon = () => (
    <Svg width={32} height={32} viewBox="0 0 24 24" fill="#fff">
        <Path d="M8 5v14l11-7z" />
    </Svg>
);
const BackGalleryIcon = () => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);
const EditIcon = () => (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke={IC} strokeWidth={1.8} strokeLinecap="round" />
        <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke={IC} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);
const TimerIcon = () => (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="13" r="8" stroke={IC} strokeWidth={1.8} />
        <Path d="M12 9v4l3 3M9 1h6M12 1v3" stroke={IC} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);
const FlashIcon = () => (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke={IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);
const CropIcon = ({ active }: { active: boolean }) => (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14" stroke={active ? Colors.primary : IC} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);
const RotateIcon = ({ active }: { active: boolean }) => (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M1 4v6h6M3.51 15a9 9 0 1 0 2.13-9.36L1 10" stroke={active ? Colors.primary : IC} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);
const EffectsIcon = ({ active }: { active: boolean }) => (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="5" stroke={active ? Colors.primary : IC} strokeWidth={1.8} />
        <Path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke={active ? Colors.primary : IC} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);
const FiltersIcon = ({ active }: { active: boolean }) => (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M4 6h16M8 12h8M11 18h2" stroke={active ? Colors.primary : IC} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
);

// ─────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────

// Gallery
const gs = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#1C1C1E' },
    safeTop: { backgroundColor: '#1C1C1E' },
    handle: {
        width: 40, height: 4, borderRadius: 2,
        backgroundColor: 'rgba(255,255,255,0.28)',
        alignSelf: 'center', marginTop: 8, marginBottom: 14,
    },
    topRow: { alignItems: 'center', marginBottom: 14 },
    recentPill: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        backgroundColor: '#3A3A3C',
        paddingHorizontal: 18, paddingVertical: 9, borderRadius: 22,
    },
    recentTxt: { color: '#fff', fontSize: FontSizes.md, fontWeight: '700' },
    tabRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, gap: 6, marginBottom: 10 },
    tab: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
    tabOn: { backgroundColor: Colors.primary },
    tabTxt: { color: 'rgba(255,255,255,0.5)', fontSize: FontSizes.sm, fontWeight: '600' },
    tabTxtOn: { color: '#fff' },
    gridContent: { paddingBottom: 100 },
    thumb: { width: '100%', height: '100%' },
    durBadge: {
        position: 'absolute', bottom: 6, left: 6,
        backgroundColor: 'rgba(0,0,0,0.62)',
        paddingHorizontal: 5, paddingVertical: 2, borderRadius: 4,
    },
    durTxt: { color: '#fff', fontSize: 10, fontWeight: '600' },
    selCircle: {
        position: 'absolute', top: 6, right: 6,
        width: 22, height: 22, borderRadius: 11,
        borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.7)',
        backgroundColor: 'rgba(0,0,0,0.28)',
        justifyContent: 'center', alignItems: 'center',
    },
    selCircleOn: { backgroundColor: Colors.primary, borderColor: Colors.primary },
    selCheck: { color: '#fff', fontSize: 12, fontWeight: '800' },
    empty: { color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginTop: 60 },
    bottomBar: {
        flexDirection: 'row', justifyContent: 'space-around',
        paddingVertical: 12,
        paddingBottom: Platform.OS === 'ios' ? 24 : 12,
        backgroundColor: '#1C1C1E',
        borderTopWidth: 0.5, borderTopColor: 'rgba(255,255,255,0.1)',
    },
    bottomBtn: { width: 48, height: 48, justifyContent: 'center', alignItems: 'center' },
});

// Preview / Add Post
const pv = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#000' },
    safeArea: { flex: 1 },
    playOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    playBtn: {
        width: 70, height: 70, borderRadius: 35,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center', alignItems: 'center',
    },
    topRow: { alignItems: 'center', paddingTop: 6 },
    addSoundBtn: {
        backgroundColor: 'rgba(40,40,40,0.85)',
        paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    },
    addSoundTxt: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    timerTxt: {
        color: 'rgba(255,255,255,0.82)',
        textAlign: 'center', marginTop: 6,
        fontSize: FontSizes.sm, fontWeight: '500',
    },
    sidebar: {
        position: 'absolute', right: 14, top: '20%',
        alignItems: 'center', gap: 24,
    },
    sideBtn: { alignItems: 'center', gap: 3 },
    sideBtnIcon: { color: '#fff', fontSize: 20, fontWeight: '700' },
    sideBtnLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 10, fontWeight: '500' },
    bottomSection: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Platform.OS === 'ios' ? 36 : 18,
    },
    pillRow: { flexDirection: 'row', justifyContent: 'center', gap: 4, marginBottom: 22 },
    pill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20 },
    pillOn: { backgroundColor: Colors.primary },
    pillTxt: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.sm, fontWeight: '600' },
    pillTxtOn: { color: '#fff' },
    controlRow: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between', paddingHorizontal: 16,
    },
    ctrlBtn: {
        width: 46, height: 46, borderRadius: 23,
        backgroundColor: 'rgba(255,255,255,0.12)',
        justifyContent: 'center', alignItems: 'center',
    },
    postBtn: {
        width: 76, height: 76, borderRadius: 38,
        backgroundColor: Colors.primary,
        borderWidth: 4, borderColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center', alignItems: 'center',
    },
    postBtnInner: { width: 28, height: 28, borderRadius: 7, backgroundColor: '#fff' },
    uploadCell: { alignItems: 'center', gap: 4 },
    uploadThumb: { width: 52, height: 52, borderRadius: 10, borderWidth: 2, borderColor: '#fff' },
    uploadLabel: { color: '#fff', fontSize: 11, fontWeight: '600' },
});

// Edit
const ed = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#1C1C1E' },
    header: {
        flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg, paddingVertical: 14,
    },
    cancel: { color: 'rgba(255,255,255,0.6)', fontSize: FontSizes.md },
    title: { color: '#fff', fontSize: FontSizes.lg, fontWeight: '700' },
    doneBtn: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 20, paddingVertical: 7, borderRadius: Radius.full,
    },
    doneTxt: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '700' },
    imgWrapper: {
        flex: 1, position: 'relative', overflow: 'hidden',
        marginHorizontal: 16, marginBottom: 8,
        backgroundColor: '#000', borderRadius: 4,
    },
    img: { width: '100%', height: '100%' },
    corner: {
        position: 'absolute',
        width: 14, height: 14, borderRadius: 7,
        backgroundColor: '#fff',
    },
    undoRow: { position: 'absolute', bottom: 10, right: 10, flexDirection: 'row', gap: 8 },
    undoBtn: {
        width: 32, height: 32, borderRadius: 16,
        backgroundColor: 'rgba(0,0,0,0.55)',
        justifyContent: 'center', alignItems: 'center',
    },
    undoTxt: { color: '#fff', fontSize: 14 },
    panel: { backgroundColor: '#1C1C1E' },
    toolContent: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        gap: 8,
        alignItems: 'center',
    },
    ratioCell: {
        paddingHorizontal: 12, paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: '#2C2C2E',
        minWidth: 44, alignItems: 'center', justifyContent: 'center',
    },
    ratioCellOn: { backgroundColor: Colors.primary },
    ratioTxt: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.sm, fontWeight: '600' },
    ratioTxtOn: { color: '#fff' },
    rotCell: { alignItems: 'center', gap: 4, minWidth: 60, paddingVertical: 6, marginRight: 12 },
    rotIcon: { color: '#fff', fontSize: 22 },
    rotLabel: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.xs },
    effectsWrap: { paddingHorizontal: Spacing.lg },
    fxSliderRow: { paddingVertical: 10 },
    fxTrack: { height: 4, backgroundColor: '#3A3A3C', borderRadius: 2, position: 'relative' },
    fxFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 2 },
    fxThumb: {
        position: 'absolute', top: -8,
        width: 20, height: 20, borderRadius: 10,
        backgroundColor: Colors.primary, borderWidth: 2, borderColor: '#fff',
    },
    fxBtn: { alignItems: 'center', gap: 4, minWidth: 70, paddingVertical: 4, marginRight: 8 },
    fxIcon: { color: 'rgba(255,255,255,0.6)', fontSize: 18 },
    fxLabel: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.xs },
    filterCell: { alignItems: 'center', gap: 4, marginRight: 8 },
    filterThumbWrap: { width: 60, height: 60, borderRadius: 8, overflow: 'hidden', position: 'relative' },
    filterThumb: { width: '100%', height: '100%' },
    filterSel: { ...StyleSheet.absoluteFillObject, borderWidth: 2.5, borderColor: Colors.primary, borderRadius: 8 },
    filterName: { color: 'rgba(255,255,255,0.55)', fontSize: FontSizes.xs },
    tabBar: {
        flexDirection: 'row',
        borderTopWidth: 0.5, borderTopColor: 'rgba(255,255,255,0.1)',
        paddingTop: 10,
        paddingBottom: Platform.OS === 'ios' ? 30 : 12,
    },
    tabItem: { flex: 1, alignItems: 'center', gap: 3 },
    tabLabel: { color: 'rgba(255,255,255,0.45)', fontSize: FontSizes.xs },
    tabLabelOn: { color: Colors.primary, fontWeight: '600' },
});

// Text
const tx = StyleSheet.create({
    topRow: { alignItems: 'center', paddingTop: 6 },
    addSoundBtn: {
        backgroundColor: 'rgba(40,40,40,0.85)',
        paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    },
    addSoundTxt: { color: '#fff', fontSize: FontSizes.sm, fontWeight: '600' },
    sidebar: { position: 'absolute', right: 14, top: '12%', alignItems: 'center', gap: 20 },
    sideBtn: { alignItems: 'center', gap: 3 },
    sideBtnIcon: { color: '#fff', fontSize: 18, fontWeight: '700' },
    sideBtnLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 10 },
    textArea: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 36,
    },
    overlayTxt: {
        fontSize: 38, fontWeight: '700',
        textShadowColor: 'rgba(0,0,0,0.7)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 4,
    },
    redDot: {
        position: 'absolute', right: 14, bottom: '28%',
        width: 13, height: 13, borderRadius: 7,
        backgroundColor: '#EF4444',
    },
    bottomArea: { backgroundColor: 'rgba(0,0,0,0.9)' },
    colorRow: { paddingHorizontal: Spacing.lg, paddingVertical: 10 },
    colorDot: {
        width: 28, height: 28, borderRadius: 14,
        marginRight: 10,
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    },
    colorDotOn: { borderWidth: 3, borderColor: '#fff' },
    fontRow: { paddingHorizontal: Spacing.lg, paddingVertical: 8 },
    fontChip: {
        paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, marginRight: 8,
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)',
    },
    fontChipOn: { backgroundColor: 'rgba(255,255,255,0.22)', borderColor: '#fff' },
    fontChipTxt: { color: 'rgba(255,255,255,0.6)', fontSize: FontSizes.xs, fontWeight: '600' },
    fontChipTxtOn: { color: '#fff' },
    inputRow: {
        flexDirection: 'row', alignItems: 'center',
        paddingHorizontal: Spacing.lg, paddingVertical: 10,
        paddingBottom: Platform.OS === 'ios' ? 2 : 10,
        borderTopWidth: 0.5, borderTopColor: 'rgba(255,255,255,0.1)',
        gap: 10,
    },
    menuBtn: {
        width: 36, height: 36, borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.14)',
        justifyContent: 'center', alignItems: 'center',
    },
    menuTxt: { color: '#fff', fontSize: 16 },
    input: { flex: 1, color: '#fff', fontSize: FontSizes.md, paddingVertical: 8 },
    colorPreview: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#fff' },
});
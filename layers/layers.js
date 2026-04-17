var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_DEM_Jalisco_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DEM_Jalisco<br />\
    <img src="styles/legend/DEM_Jalisco_2_0.png" /> <= 454.0000<br />\
    <img src="styles/legend/DEM_Jalisco_2_1.png" /> 454.0000 - 912.0000<br />\
    <img src="styles/legend/DEM_Jalisco_2_2.png" /> 912.0000 - 1370.0000<br />\
    <img src="styles/legend/DEM_Jalisco_2_3.png" /> 1370.0000 - 1828.0000<br />\
    <img src="styles/legend/DEM_Jalisco_2_4.png" /> 1828.0000 - 2286.0000<br />\
    <img src="styles/legend/DEM_Jalisco_2_5.png" /> 2286.0000 - 2744.0000<br />\
    <img src="styles/legend/DEM_Jalisco_2_6.png" /> 2744.0000 - 3202.0000<br />\
    <img src="styles/legend/DEM_Jalisco_2_7.png" /> 3202.0000 - 3660.0000<br />\
    <img src="styles/legend/DEM_Jalisco_2_8.png" /> > 3660.0000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DEM_Jalisco_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-11799881.485140, 2154919.563164, -11465892.090654, 2391895.148981]
        })
    });
var format_TabernasSierraOccidental_3 = new ol.format.GeoJSON();
var features_TabernasSierraOccidental_3 = format_TabernasSierraOccidental_3.readFeatures(json_TabernasSierraOccidental_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TabernasSierraOccidental_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TabernasSierraOccidental_3.addFeatures(features_TabernasSierraOccidental_3);
var lyr_TabernasSierraOccidental_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TabernasSierraOccidental_3, 
                style: style_TabernasSierraOccidental_3,
                popuplayertitle: 'Tabernas Sierra Occidental',
                interactive: true,
                title: '<img src="styles/legend/TabernasSierraOccidental_3.png" /> Tabernas Sierra Occidental'
            });
var format_TabernasSierraAmula_4 = new ol.format.GeoJSON();
var features_TabernasSierraAmula_4 = format_TabernasSierraAmula_4.readFeatures(json_TabernasSierraAmula_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TabernasSierraAmula_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TabernasSierraAmula_4.addFeatures(features_TabernasSierraAmula_4);
var lyr_TabernasSierraAmula_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TabernasSierraAmula_4, 
                style: style_TabernasSierraAmula_4,
                popuplayertitle: 'Tabernas Sierra Amula',
                interactive: true,
                title: '<img src="styles/legend/TabernasSierraAmula_4.png" /> Tabernas Sierra Amula'
            });
var format_TabernasCosta_5 = new ol.format.GeoJSON();
var features_TabernasCosta_5 = format_TabernasCosta_5.readFeatures(json_TabernasCosta_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TabernasCosta_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TabernasCosta_5.addFeatures(features_TabernasCosta_5);
var lyr_TabernasCosta_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TabernasCosta_5, 
                style: style_TabernasCosta_5,
                popuplayertitle: 'Tabernas Costa',
                interactive: true,
                title: '<img src="styles/legend/TabernasCosta_5.png" /> Tabernas Costa'
            });
var format_IndicacionesdeTabernaelTizateaTabernaelTizate_6 = new ol.format.GeoJSON();
var features_IndicacionesdeTabernaelTizateaTabernaelTizate_6 = format_IndicacionesdeTabernaelTizateaTabernaelTizate_6.readFeatures(json_IndicacionesdeTabernaelTizateaTabernaelTizate_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IndicacionesdeTabernaelTizateaTabernaelTizate_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IndicacionesdeTabernaelTizateaTabernaelTizate_6.addFeatures(features_IndicacionesdeTabernaelTizateaTabernaelTizate_6);
var lyr_IndicacionesdeTabernaelTizateaTabernaelTizate_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IndicacionesdeTabernaelTizateaTabernaelTizate_6, 
                style: style_IndicacionesdeTabernaelTizateaTabernaelTizate_6,
                popuplayertitle: 'Indicaciones de Taberna el Tizate a Taberna el Tizate',
                interactive: true,
                title: '<img src="styles/legend/IndicacionesdeTabernaelTizateaTabernaelTizate_6.png" /> Indicaciones de Taberna el Tizate a Taberna el Tizate'
            });
var format_DORaicilla_7 = new ol.format.GeoJSON();
var features_DORaicilla_7 = format_DORaicilla_7.readFeatures(json_DORaicilla_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DORaicilla_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DORaicilla_7.addFeatures(features_DORaicilla_7);
var lyr_DORaicilla_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DORaicilla_7, 
                style: style_DORaicilla_7,
                popuplayertitle: 'DO Raicilla',
                interactive: true,
                title: '<img src="styles/legend/DORaicilla_7.png" /> DO Raicilla'
            });
var format_Departamentos_8 = new ol.format.GeoJSON();
var features_Departamentos_8 = format_Departamentos_8.readFeatures(json_Departamentos_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamentos_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamentos_8.addFeatures(features_Departamentos_8);
var lyr_Departamentos_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamentos_8, 
                style: style_Departamentos_8,
                popuplayertitle: 'Departamentos',
                interactive: true,
                title: '<img src="styles/legend/Departamentos_8.png" /> Departamentos'
            });
var group_MapaDORaicilla = new ol.layer.Group({
                                layers: [lyr_TabernasSierraOccidental_3,lyr_TabernasSierraAmula_4,lyr_TabernasCosta_5,lyr_IndicacionesdeTabernaelTizateaTabernaelTizate_6,lyr_DORaicilla_7,],
                                fold: 'close',
                                title: 'Mapa DO Raicilla'});

lyr_GoogleMaps_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_DEM_Jalisco_2.setVisible(true);lyr_TabernasSierraOccidental_3.setVisible(true);lyr_TabernasSierraAmula_4.setVisible(true);lyr_TabernasCosta_5.setVisible(true);lyr_IndicacionesdeTabernaelTizateaTabernaelTizate_6.setVisible(true);lyr_DORaicilla_7.setVisible(true);lyr_Departamentos_8.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_GoogleSatellite_1,lyr_DEM_Jalisco_2,group_MapaDORaicilla,lyr_Departamentos_8];
lyr_TabernasSierraOccidental_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_TabernasSierraAmula_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_TabernasCosta_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_IndicacionesdeTabernaelTizateaTabernaelTizate_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_DORaicilla_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Departamentos_8.set('fieldAliases', {'id': 'id', 'name': 'name', });
lyr_TabernasSierraOccidental_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_TabernasSierraAmula_4.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_TabernasCosta_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_IndicacionesdeTabernaelTizateaTabernaelTizate_6.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_DORaicilla_7.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Departamentos_8.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', });
lyr_TabernasSierraOccidental_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_TabernasSierraAmula_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_TabernasCosta_5.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_IndicacionesdeTabernaelTizateaTabernaelTizate_6.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_DORaicilla_7.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Departamentos_8.set('fieldLabels', {'id': 'no label', 'name': 'no label', });
lyr_Departamentos_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_bangunandesaperintis_1 = new ol.format.GeoJSON();
var features_bangunandesaperintis_1 = format_bangunandesaperintis_1.readFeatures(json_bangunandesaperintis_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunandesaperintis_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunandesaperintis_1.addFeatures(features_bangunandesaperintis_1);
var lyr_bangunandesaperintis_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunandesaperintis_1, 
                style: style_bangunandesaperintis_1,
                popuplayertitle: 'bangunan desa perintis',
                interactive: true,
                title: '<img src="styles/legend/bangunandesaperintis_1.png" /> bangunan desa perintis'
            });
var format_jalandesaperintis_2 = new ol.format.GeoJSON();
var features_jalandesaperintis_2 = format_jalandesaperintis_2.readFeatures(json_jalandesaperintis_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesaperintis_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesaperintis_2.addFeatures(features_jalandesaperintis_2);
var lyr_jalandesaperintis_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesaperintis_2, 
                style: style_jalandesaperintis_2,
                popuplayertitle: 'jalan desa perintis',
                interactive: true,
                title: '<img src="styles/legend/jalandesaperintis_2.png" /> jalan desa perintis'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_bangunandesaperintis_1.setVisible(true);lyr_jalandesaperintis_2.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_bangunandesaperintis_1,lyr_jalandesaperintis_2];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_bangunandesaperintis_1.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'keterangan': 'keterangan', 'foto': 'foto', });
lyr_jalandesaperintis_2.set('fieldAliases', {'id': 'id', 'nama_jln': 'nama_jln', 'keterangan': 'keterangan', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_bangunandesaperintis_1.set('fieldImages', {'id': 'TextEdit', 'nama_bgn': 'TextEdit', 'keterangan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_jalandesaperintis_2.set('fieldImages', {'id': '', 'nama_jln': '', 'keterangan': '', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_bangunandesaperintis_1.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'keterangan': 'no label', 'foto': 'no label', });
lyr_jalandesaperintis_2.set('fieldLabels', {'id': 'no label', 'nama_jln': 'no label', 'keterangan': 'no label', });
lyr_jalandesaperintis_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
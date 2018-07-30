'use strict';
var blendedRating = requirePO('SupplierCategory/BlendedRating');

module.exports = {
    qualitySettings: {
        name: 'Quality Settings',
        fields: [
            {name: 'Quality - Qualitative Weight Field', elem: blendedRating.qualityQualitativeWeightField},
            {name: 'Quality - RI Quality Rating Weight Field', elem: blendedRating.qualityRiQualityRatingWeightField},
            {name: 'Quality - Final NC Rating Weight Field', elem: blendedRating.qualityFinalNcRatingWeightField},
            {name: 'Quality - Final CA Rating Weight Field', elem: blendedRating.qualityFinalCaRatingWeightField},
            {name: 'Quality - DPMO Rating Weight Field', elem: blendedRating.qualityDpmoRatingWeightField}
        ],
        total: blendedRating.qualityTotalWeightField
    },
    deliverySettings: {
        name: 'Delivery Settings',
        fields: [
            {name: 'Delivery - Receiving Weight Field', elem: blendedRating.deliveryReceivingWeightField},
            {name: 'Delivery - PO Line Weight Field', elem: blendedRating.deliveryPoLineWeightField}
        ],
        total: blendedRating.deliveryTotalWeightField
    },
    overallSettings: {
        name: 'Overall Settings',
        fields: [
            {name: 'Overall - Receiving Weight Field', elem: blendedRating.overallReceivingWeightField},
            {name: 'Overall - PO Line Weight Field', elem: blendedRating.overallPoLineWeightField},
            {name: 'Overall - Qualitative Weight Field', elem: blendedRating.overallQualitativeWeightField},
            {name: 'Overall - RI Quality Rating Weight Field', elem: blendedRating.overallRiQualityRatingWeightField},
            {name: 'Overall - Final NC Rating Weight Field', elem: blendedRating.overallFinalNcRatingWeightField},
            {name: 'Overall - Final CA Rating Weight Field', elem: blendedRating.overallFinalCaRatingWeightField},
            {name: 'Overall - DPMO Rating Weight Field', elem: blendedRating.overallDpmoRatingWeightField},
        ],
        total: blendedRating.overallTotalWeightField
    }
}

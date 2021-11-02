// LINT_TAG EFD2D909E0271969A78308915E534FD5892C64C4892B13003EACAD6C9FB256F
'use strict';

class specificCalibrationDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getDescriptionListsData(request) {
        return this.dataService.getDescriptionListsData(request).then(result => result.data);
    }

    getAqlSampleList(request) {
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getSpecificCalibrationHist(request) {
        return this.dataService.getSpecificCalibrationHist(request).then(result => result.data);
    }

    getRequiredToolsGridList(params) {
        return this.dataService.getGtCriteriaReqToolList(params).then(result => result.data);
    }

    getrequiredToolsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang.ASSET_TYPE
            }
        ];
        return columns;
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.SPECIFIC_CRIT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },

            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang.MINIMUM_DECIMAL_PRECISION
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang.TARGET
            },
            {
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang.NEGATIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang.BILETERAL_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang.POSITIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang.ATTRIBUTE_VARIABLE
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang.PASS_OR_FAIL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceType',
                "caption":   lang.TOLERANCE_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'preloadQtyType',
                "caption":   lang.PRELOAD_DATA_CAPTURE_GRID
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang.REQUIRE_TOOL_NUMBER_ENTRY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang.MINIMUM_NUM_OF_TOOL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'showMeasurementLimits',
                "caption":   lang.SHOW_MEASUREMENT_LIMITS
            },
            {
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang.GDT
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang.GDT_DESC
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new specificCalibrationDetailService( dataService );
    }
}

specificCalibrationDetailService.factory.$inject = [ 'dataService' ];
export default specificCalibrationDetailService;

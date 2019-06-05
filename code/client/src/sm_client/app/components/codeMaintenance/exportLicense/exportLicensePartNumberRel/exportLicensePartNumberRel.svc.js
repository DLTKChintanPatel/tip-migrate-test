// LINT_TAG 7CF39D42704F0D1FBB5CCB591BA1E2BB8113917B473F1F5E5E393DB19E1C008A
'use strict';

class exportLicensePartNumberRelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getBomPartRevListColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            }

        ];
    }

    getUpperPartExportRelListColumn(lang) {
        let self = this;
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'partNumber',
                "allowEditing":    true,
                "caption":         lang.UPPER_PART_NUMBER,
                "validationRules": [
                    {
                        "type":    "required",
                        "message": lang.PART_NUMBER_REQUIRED
                    }
                ]
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partType',
                "allowEditing": false,
                "caption":      lang.PART_TYPE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang.REVISION,
                "cssClass":     'readonly',
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "allowEditing":       false,
                "caption":            lang.DATE_REVISED,
                "dataType":           'date',
                "cssClass":           'readonly',
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly',
            }
        ];
        return columns;
    }

    getLowerPartExportRelListColumn(lang) {
        let self = this;
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'partNumber',
                "allowEditing":    true,
                "caption":         lang.LOWER_PART_NUMBER,
                "validationRules": [
                    {
                        "type":    "required",
                        "message": lang.PART_NUMBER_REQUIRED
                    }
                ]
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang.REVISION,
                "cssClass":     'readonly',
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "allowEditing":       false,
                "caption":            lang.DATE_REVISED,
                "dataType":           'date',
                "cssClass":           'readonly',
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly',
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new exportLicensePartNumberRelService( dataService );
    }
}

exportLicensePartNumberRelService.factory.$inject = [ 'dataService' ];
export default exportLicensePartNumberRelService;

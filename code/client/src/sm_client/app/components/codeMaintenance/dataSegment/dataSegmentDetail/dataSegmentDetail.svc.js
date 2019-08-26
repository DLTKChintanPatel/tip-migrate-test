// LINT_TAG CD160FDB0892ADD56C2895B5E1356382FC3C55EA854180B0BCF9FBC5A44FDE2B
'use strict';

class dataSegmentDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    customElementAuditTrail( params ) {
        return this.dataService.customElementAuditTrail( params ).then( result => result.data );
    }

    updateSaveSfeSpcDataEntry (params) {
        return this.dataService.updateSaveSfeSpcDataEntry(params).then(result => result.data);
    }

    getHistoryGridColumns (lang, segmentTypeList) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'label',
                "caption":   lang.SEGMENT_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'elementType',
                "caption":      lang.SEGMENT_TYPE,
                "cellTemplate": function (container, options) {
                    let segmentType = segmentTypeList.find( x => x.id === options.data.elementType );
                    container[0].innerText = segmentType ? segmentType.name : options.data.elementType;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_MODIFIED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'numMinValue',
                "caption":   lang.NUMERIC_MINIMUM_VALUE
            },
            {
                "alignment": 'center',
                "dataField": 'numMaxValue',
                "caption":   lang.NUMERIC_MAXIMUM_VALUE
            },
            {
                "alignment": 'center',
                "dataField": 'maxlength',
                "caption":   lang.FIELD_SIZE
            },
            {
                "alignment": 'center',
                "dataField": 'radioGroupOptions',
                "caption":   lang.RADIO_GROUP_OPTIONS
            },
            {
                "alignment": 'center',
                "dataField": 'dropDownOptions',
                "caption":   lang.DROP_DOWN_OPTIONS
            },
            {
                "alignment": 'center',
                "dataField": 'mruCapable',
                "caption":   lang.MRU_CAPABLE
            },
            {
                "alignment": 'center',
                "dataField": 'duration',
                "caption":   lang.DURATION
            },

        ];
        return columns;
    }

    getInvItemNumberGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
        ];
        return columns;
    }

    getInventoryItemNumberRecords(params) {
        return this.dataService.getInventoryItemNumberRecords(params).then(result => result.data);
    }

    findCustomElement(params) {
        return this.dataService.findCustomElement(params).then(result => result.data);
    }

    getTimeLapseEventListColumns(lang, timeLapseRowLookUp) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'label',
                "caption":   lang.SEGMENT_NAME,
                "lookup":    {
                    "dataSource": function(options) {
                        return {
                            "store":  timeLapseRowLookUp,
                            "filter": options.data ? [ "elementType", "=", options.data.isFirstRow ? "datetime" : "timeControlled" ] : null
                        };
                    },
                    "valueExpr":   "guiElementsPk",
                    "displayExpr": "label"
                },
                "setCellValue": function(rowData, value) {
                    if (value) {
                        let event = timeLapseRowLookUp.find(o => o.guiElementsPk === value);
                        rowData.elementsPk = value;
                        rowData.elementId = event.elementId;
                        rowData.warnPriorToFailure = false;
                        let eventAttributes = JSON.parse(event.attributes);
                        if (eventAttributes) {
                            rowData.maxDuration = eventAttributes.maxDuration ? eventAttributes.maxDuration : null;
                            rowData.minDuration = eventAttributes.minDuration ? eventAttributes.minDuration : null;
                        }
                    }
                    this.defaultSetCellValue(rowData, value);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'elementType',
                "allowEditing":       false,
                "caption":            lang.SEGMENT_TYPE,
                "calculateCellValue": function (data) {
                    let cellvalue = data.isFirstRow ? lang.DATE_AND_TIME : lang.TIME_CONTROLLED; //"Date & Time" : "Time Duration";
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnPriorToFailure',
                "caption":            lang.WARN_PRIOR_TO_FAILURE,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.warnPriorToFailure == 'T' || data.warnPriorToFailure == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang.WARN_MINUTES
            },
            {
                "alignment":    'center',
                "dataField":    'minDuration',
                "dataType":     'number',
                "caption":      lang.MINIMUM_DURATION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'maxDuration',
                "dataType":     'number',
                "caption":      lang.MAXIMUM_DURATION,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'elementsPk',
                "dataType":  'number',
                "caption":   lang.ID,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'elementId',
                "dataType":  'number',
                "caption":   lang.ID,
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'id',
                "dataType":  'number',
                "caption":   lang.ID,
                "visible":   false,
                "sortOrder": 'asc',
                "sortIndex": 0
            }
        ];
        return columns;
    }

    getTimeLapseEventCustomElements(params) {
        return this.dataService.getCustomElementsByPkList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new dataSegmentDetailService( dataService );
    }
}

dataSegmentDetailService.factory.$inject = [ 'dataService' ];
export default dataSegmentDetailService;

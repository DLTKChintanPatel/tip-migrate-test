// LINT_TAG 87FD6ACEBF6C5993AF9A75AAE246DCB4E64FF4182EEEBE4234504BA0550B702D
'use strict';

class caListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // TODO Remove
    getCAListData () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "loginId":        userData.loginId,
            "supplier":       userData.restrictSupplier,
            "suppliers":      userData.suppliers,
            "businessUnit":   userData.businessUnit,
            "securityGroups": userData.securityGroups
        };
        return this.dataService.getCAList( request ).then( result => result.data );
    }

    getCaTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getCaTypeList( request ).then( result => result.data );
    }

    getCaData ( data ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplierNumber": userData.restrictSupplier,
            "siteCode":       data.siteCode,
            "businessUnit":   userData.businessUnit,
            "casn":           data.casn,
            "typeRev":        data.typeRev,
            "caType":         data.caType,
            "loginId":        userData.loginId,
            "isCaViewOnly":   data.isCaViewOnly
        };
        return this.dataService.getCaRecord( request ).then( result => result.data );
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'caSupplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'delayDays',
                "caption":   lang.DELAY_DAYS,
                "calculateCellValue": (data) => {
                    let hours = (data.totalDelayMin % (24 * 60)) / 60;
                    let minutes = data.totalDelayMin % 60;
                    let adjustedHours = ((data.totalDelayMin - minutes) % (24 * 60)) / 60;
                    let days = (data.totalDelayMin - (hours * 60)) / (24 * 60);
                    return lang.DELAY_DAYS_VALUE.replace('%1%', days).replace('%2%', adjustedHours);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'delayHours',
                "caption":   lang.DELAY_HOURS,
                "calculateCellValue": (data) => {
                    let minutes = data.totalDelayMin % 60;
                    let hours = (data.totalDelayMin - minutes) / 60;
                    return lang.DELAY_HOURS_VALUE.replace('%1%', hours).replace('%2%', minutes);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'caDateCreat',
                "dataType":  "date",
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'processDateCls',
                "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'caDateReq',
                "dataType":  "date",
                "caption":   lang.DATE_RESPONSE_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'caSummary',
                "caption":   lang.CA_SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'caPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'partOnHold',
                "caption":   lang.PART_ON_HOLD
            },
            {
                "alignment": 'center',
                "dataField": 'caPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caLn',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caWhoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'assignedToName',
                "caption":   lang.ASSIGNED_TO_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyNc',
                "caption":   lang.QUANTITY_NC
            },
            {
                "alignment": 'center',
                "dataField": 'caLotQty',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'caQtyInsp',
                "caption":   lang.QUANTITY_INSPECTED
            },
            {
                "alignment": 'center',
                "dataField": 'dateIdentified',
                "dataType":  "date",
                "caption":   lang.DATE_IDENTIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'caInspector',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'authorName',
                "caption":   lang.AUTHOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'caSupPn',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateResponseReceived',
                "dataType":  "date",
                "caption":   lang.DATE_RESPONSE_RECEIVED
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwActionDue',
                "dataType":  "date",
                "caption":   lang.DATE_ACTION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.TYPE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caBuyer',
                "caption":   lang.Buyer
            },
            {
                "alignment": 'center',
                "dataField": 'caCommodity',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caContract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'caProject',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'caPriority',
                "caption":   lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'caNcnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caActionBy',
                "caption":   lang.ACTION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectivity',
                "dataType":  "date",
                "caption":   lang.DATE_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'caEffectUnit',
                "caption":   lang.UNIT_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwOk',
                "caption":   lang.VERIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'caFlwDate',
                "dataType":  "date",
                "caption":   lang.DATE_VERIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'caExtension',
                "dataType":  "date",
                "caption":   lang.DATE_EXTENDED
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caLocation',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'caPnRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'caProgramcode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'repeatDiscrepancy',
                "caption":   lang.REPEAT_DISCREPANCY
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  "date",
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'flwWhoModified',
                "caption":   lang.FLW_WHO_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'flwDateModified',
                "dataType":  "date",
                "caption":   lang.FLW_DATE_MODIFIED
            }
        ];
        return columns;
    }

    getCaTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new caListService( dataService );
    }
}

caListService.factory.$inject = [ 'dataService' ];
export default caListService;

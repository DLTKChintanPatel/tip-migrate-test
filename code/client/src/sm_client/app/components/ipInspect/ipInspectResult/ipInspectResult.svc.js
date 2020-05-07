// LINT_TAG 6B6FD337CDDF4B96A526C73F48665E9485E2494BD78D810F50A4EB0B879837E0
'use strict';
import $log from 'hlog';

class ipInspectResultService {
    constructor ( dataService, $q ) {
        this.dataService = dataService;
        this.$q = $q;
    }

    getIpMemoText ( request ) {
        return this.dataService.getMemoText( request ).then( result => result.data );
    }

    getTotalNcQtyForLinkedNC ( params ) {
        return this.dataService.getTotalNcQtyForLinkedNC( params ).then( data => data.data );
    }

    getIpNcHistory ( params ) {
        return this.dataService.getIpNcHistory( params ).then( data => data.data );
    }

    getNonconformList ( params ) {
        return this.dataService.getNonconformList( params ).then( data => data.data );
    }

    ipInspectionSave ( request ) {
        return this.dataService.ipInspectionSave( request ).then( result => result.data );
    }

    getTraceableBOMUpper ( params ) {
        return this.dataService.getTraceableBOMUpper( params ).then ( data => data.data );
    }

    getConfigurationPartRev ( params ) {
        return this.dataService.getConfigurationPartRev( params ).then ( data => data.data );
    }

    getOpenNcData ( orderNum, serialNumber, businessUnit ) {
        var deferred = this.$q.defer();
        this.dataService.getOpenNcData( orderNum, serialNumber, businessUnit ).then( response => {
            deferred.resolve( response.data );
        } );
        return deferred.promise;
    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getNcTypeList( request ).then( result => result.data );
    }

    saveOrUpdateSpcSession(request) {
        return this.dataService.saveOrUpdateSpcSession(request).then(result => result.data);
    }

    registerSpcNumResult(request) {
        return this.dataService.registerSpcNumResult(request).then(result => result.data);
    }

    listSpcSetups(request) {
        return this.dataService.listSpcSetups(request).then(result => result.data);
    }

    listSpcCriteria(request) {
        return this.dataService.listCriteria(request).then(result => result.data);
    }

    getDispositionListColumns ( lang, self, $scope, $compile ) {
        //toad call for this page calls these tables, not sure which are needed:
        //IP_TYPE
        //G_ITEM_MASTER
        //IP_RECORD_TO_PROC
        //NONCONFORM
        //IP_TRANSACT ** MAIN ONE
        //SN_UPPER_LEVEL
        //work order MWI070617_001 has 5 dispositions to use
        //if work order is locked and nobody is using. delete the lock from G_LOCK_FILE
        return [
            {
                "alignment":          "center",
                "dataField":          'configCreated', //
                "caption":            lang.CONFIGURATION_CREATED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.configCreated == 'T' || data.configCreated == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":    "center",
                "dataField":    'serialNum', //IP_TRANSACT.SERIAL_NUM
                "caption":      lang.SERIAL_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":     "center",
                "dataField":     'heatCode', //IP_TRANSACT.HEAT_CODE
                "caption":       lang.HEAT_CODE,
                "allowEditing":  (self.canEditIP() && self.domain.inspectDetails.ipRec.inspStatus == 'C' && self.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T'),
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     'dateCode', //IP_TRANSACT.DATE_CODE
                "caption":       lang.DATE_CODE,
                "allowEditing":  (self.canEditIP() && self.domain.inspectDetails.ipRec.inspStatus == 'C' && self.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T'),
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     'lotCode', //IP_TRANSACT.LOT_CODE
                "caption":       lang.LOT_CODE,
                "allowEditing":  (self.canEditIP() && self.domain.inspectDetails.ipRec.inspStatus == 'C' && self.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T'),
                "customizeText": function(cell) {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    'quantity', //IP_TRANSACT.QUANTITY
                "caption":      lang.QUANTITY,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'mrpStatus', //IP_TRANSACT.MRP_STATUS
                "caption":      lang.DISPOSITION_CODE,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'whoResp',
                "caption":      lang.REVISED_BY,
                "cellTemplate": ( container, options ) => {
                    if ( options.data.whoResp ) {
                        container.append( `${options.data.whoResp} ` );
                        container.append( $compile( `<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>` )( $scope ) );
                    }
                },
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'dateTransact', //IP_TRANSACT.DATE_TRANSACT
                "dataType":     'date',
                "caption":      lang.DATE_TRANSACTED,
                "allowEditing": false
                //need hours/min/seconds
            },
            {
                "alignment":    "center",
                "dataField":    'childNcsn',
                "caption":      lang.NC_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'storedUid', //IP_TRANSACT.STORED_UID
                "caption":      lang.STORED_UID,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'concatenatedUid', //IP_TRANSACT.CONCATENATED_UID
                "caption":      lang.CONCAT_UID,
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    'uidConfirmed', //IP_TRANSACT.UID_CONFIRMED
                "caption":      lang.UID_CONFIRMED,
                "allowEditing": false
            }
        ];
    }

    getIpResultLinkedNcGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "caption":   lang.QUANTITY
            }
        ];
        return columns;
    }

    getNcTypeListGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.NC_TYPE_DESCRIPTION
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'typeSrClass',
            //     "caption":   lang.TYPE_CLASSIFICATION
            // }
        ];
        return columns;
    }

    getCreateNcPromptGridColumns ( lang, $scope, $compile ) {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.SERIAL_NUMBER,
                "dataField":    'sn'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.NCNUMBER,
                "dataField":    'ncnumber'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.NC_SUMMARY,
                "dataField":    'ncSummary'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.STATUS,
                "dataField":    'ncStatus'
            }
        ];
    }

    getSelectCriteriaGridColumns ( lang, isTraceble, $scope, $compile ) {
        return [
            {
                "caption":   lang.SERIAL_NUMBER,
                "alignment": "center",
                "dataField": 'serialNumber',
                "sortIndex": 0,
                "sortOrder": "asc",
                "visible":   isTraceble
            }, {
                "caption":   lang.CRITERIA_CODE,
                "alignment": "center",
                "dataField": 'critCode',
                "sortIndex": 1,
                "sortOrder": "asc"
            }, {
                "caption":   lang.DESCRIPTION,
                "alignment": "center",
                "dataField": 'critDesc'
            }, {
                "caption":   lang.QUANTITY,
                "alignment": "center",
                "dataField": 'failQty'
            }, {
                "caption":   lang.DEFECT_CODE,
                "alignment": "center",
                "dataField": 'defectCode'
            }
        ];
    }

    getIpHistoryGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.INSPECTION_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "caption":   lang.DATE_INSPECTION_STARTED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.QUANTITY_ACCEPTED
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.QUANTITY_SCRAPPED
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption":   lang.QUANTITY_NCR
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_INSPECTION_COMPLETED
            },
        ];
        return columns;
    }

    getNcHistoryGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "caption":   lang.QUANTITY_NONCONFORMING
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "caption":   lang.NC_SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption":   lang.NC_STATUS
            },
        ];
        return columns;
    }

    getBomPartRevListColumns ( lang, $scope, $compile ) {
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

    createTc ( params ) {
        return this.dataService.createTc( params ).then ( data => data.data );
    }

    getTraceHistoryGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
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
                "dataField": 'serialnum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'prevWorkOrder',
                "caption":   lang.PREVIOUS_WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR
            },
            {
                "alignment": 'center',
                "dataField": 'operation',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'duration',
                "caption":   lang.ELAPSED_TIME
            },
            {
                "alignment": 'center',
                "dataField": 'retestInsp',
                "caption":   lang.RETEST_INSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   lang.DEFECT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'defectnum',
                "caption":   lang.DEFECT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'operresp',
                "caption":   lang.OPERATOR_RESPONSIBLE
            },
            {
                "alignment": 'center',
                "dataField": 'referenceDesignator',
                "caption":   lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'component',
                "caption":   lang.COMPONENT_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'compvend',
                "caption":   lang.COMPONENT_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'opdatetime',
                "dataType":  'date',
                "caption":   lang.DATE_OF_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ipsn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'isTextRevised',
                "caption":   lang.TEXT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'isAttachmentRevised',
                "caption":   lang.ATTACHMENT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID
            }
        ];
        return columns;
    }

    getTraceHistoryList(params) {
        return this.dataService.getTraceHistoryList(params).then(result => result.data);
    }

    static factory ( dataService, $q ) {
        return new ipInspectResultService( dataService, $q );
    }
}

ipInspectResultService.factory.$inject = [ 'dataService', '$q' ];
export default ipInspectResultService;

// LINT_TAG D3302AD82960C13AA722712B5B6574406DEA9495AE4B129861A7DB412342D2DB
'use strict';
import $log from 'hlog';

class PurchasingDetailService {
    constructor(dataService) {
        this.dataService = dataService;
        this.origPoLine = {};
        this.resetPurchaseDataFilters();
        this.purchaseData.activeStatus = true;
        this.poLineList = [];
        this.clauseList = [];
        this.clauseValues = [];
        this.sortedFilteredGpoLineList = [];
        this.opLineIndex = 0;
        this.currentPOLine = {};
        this.anyPurchaseOrders = false;
        this.anyCurrentShipments = false;
        this.massUpdateData = [];
        this.routeCodeList = [];
        this.unprocessedMassUpdateMessage = "";
        this.listLoaded = false;
        this.currentlyActive = true;
        this.multipleSelection = false;
        this.riPwAdmin = {};
        this.allAttachmentBarSettings = [];
        this.getPwAdmin();
        this.getRiSetupData();
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    getPwAdmin() {
        let userData = this.dataService.getUser().getUserData();
        if (this.objectIsEmpty(this.riPwAdmin)) {
            let params = {
                "loginId":      userData.loginId,
                "businessUnit": userData.businessUnit
            };

            return this.dataService.getSiPwAdmin(params)
                .then(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.data.message) {
                        if (this.vari) {
                            this.vari = this.dataService.returnLanguage();
                        }
                        this.$state.go('error', {
                            "data": this.vari[0][data.message]
                        });
                    } else {
                        this.riPwAdmin = data.data.riPwAdmin;
                    }
                });
        }
    }

    getRiSetupData() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "businessUnit": userData.businessUnit
        };
        this.dataService.getSIConfig(params)
            .then(result => {
                $log.info('Received: ', result.data);
                if (result.data.message) {
                    this.$state.go('error', { "data": result.data.message });
                } else {
                    this.riSetupData = result.data.riSetup;
                }
            });
    }

    AStatusToBoolean(val) {
        if (val == "A") {
            return true;
        } else {
            return false;
        }
    }

    BooleanToAStatus(val) {
        if (val) {
            return "A";
        } else {
            return "I";
        }
    }

    TFtoBoolean(val) {
        if ( val == "T" || val == "Y") {
            return true;
        } else {
            return false;
        }
    }

    BooleanToTF(val) {
        if (val == undefined) {
            return "";
        } else if ( val ) {
            return "T";
        } else {
            return "F";
        }
    }

    /** Convert string date into javascript object */
    frmtDateToDate(strDate, ignoreSeconds) {
        if (strDate) {
            let date = new Date(strDate);
            if (ignoreSeconds) {
                date.setSeconds(0);
            }
            return date;
        } else {
            return null;
        }
    }

    getPurchaseData() {
        let params = this.mapToQueryFields();
        let userData = this.dataService.getUser().getUserData();
        if (userData.restrictSupplier && userData.suppliers) {
            params.supplierSiteCodeMap = userData.supplierSiteCodeMap;
            params.manageSupplierBySiteCode = userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        }
        this.poLineList = this.dataService.getPurchasingDetailList(params).then(data => {
            let response = data.data;
            let message = response[0] ? response[0].message : null;
            let messageType = response[0] ? response[0].messageType : null;
            if (message && messageType != "INFO") {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                angular.element('#purchasingDetailWarningMess').modal('show');
            } else {
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#purchasingDetailWarningMess').modal('show');
                }
                this.poLineList = data.data;
                this.listLoaded = true;
                angular.element('#tabGridView').trigger('click');
                // this.anyPurchaseOrders =  this.sortedFilteredGpoLineList.length > 1;
            }
        });
    }

    getDefaultPurchaseData(userData) {
        let params = this.mapToQueryFields();
        params.supplierSiteCodeMap = userData.supplierSiteCodeMap;
        params.manageSupplierBySiteCode = userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false;
        this.poLineList = [];
        this.dataService.getPurchasingDetailList(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                angular.element('#purchasingDetailWarningMess').modal('show');
            } else {
                this.poLineList = data.data;
                $log.info('poLineList-' + this.poLineList.length);

                // this.anyPurchaseOrders =  this.sortedFilteredGpoLineList.length > 1;
                // angular.element('#tabGridView').trigger('click');
            }
        });
    }

    getPurchaseLineClauseList() {
        let params = this.getParamBase();

        return this.dataService.getPurchasingDetailClauseList(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                angular.element('#purchasingDetailWarningMess').modal('show');
            } else {
                this.clauseList = data.data;
                $log.info('getPurchaseLineClauseList-' + this.clauseList.length);
            }
        });
    }

    getPurchaseLineData(rowData) {
        let params = this.getParamBase();
        params.poNumber = rowData.poNumber;
        params.poLine = rowData.poLine;
        params.releaseNumber = rowData.releaseNumber;
        //params.shipmentNumber = rowData.shipmentNumber

        this.currentPOLine = rowData;
        this.newRouteCode = rowData.routeCode;
        this.newPlanningStatus = rowData.planningStatus;
        this.newInspRequired = this.TFtoBoolean(rowData.inspRequired);
        this.currentPoActiveStatus = this.AStatusToBoolean(rowData.rStatus);
        this.activeStatusToggle = (this.currentPoActiveStatus);
        this.canEditAndIsActivePO = this.userCanEdit && this.activeStatusToggle;

        $log.info('currentPOLine params', params);
        return this.dataService.getPurchasingDetail(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                angular.element('#purchasingDetailWarningMess').modal('show');
            } else {
                this.currentPOLine = angular.extend(rowData, data.data);

                if (this.currentPOLine.shipments) {
                    this.shipLastIdx = this.currentPOLine.shipments.length - 1;
                    $log.info("shipLastIdx: " + this.shipLastIdx);
                    this.shipIndex = 0;
                    this.shipFirst = false;
                    this.shipPref = false;
                    if (this.shipLastIdx > 0) {
                        this.shipNext = true;
                        this.shipLast = true;
                    } else {
                        this.shipNext = false;
                        this.shipLast = false;
                    }
                }

                let promises = [];

                if (this.currentPOLine.purchaseNotesMtsn && this.currentPOLine.purchaseNotesMtsn != 0) {
                    promises.push(this.getSpecificRemarks(this.currentPOLine.purchaseNotesMtsn).then(dataRemarks => {
                        $log.info('current purchase notes data', dataRemarks);
                        this.currentPOLine.poLineNotes = dataRemarks.text;
                        this.origPoLineNotes = dataRemarks.text;
                    }));
                }
                if (this.currentPOLine.purchaseHeaderNotesMtsn && this.currentPOLine.purchaseHeaderNotesMtsn != 0) {
                    promises.push(this.getSpecificRemarks(this.currentPOLine.purchaseHeaderNotesMtsn).then(dataRemarks => {
                        $log.info('current purchase header notes data', dataRemarks);
                        this.currentPOLine.poHeaderNotes = dataRemarks.text;
                    }));
                }
                this.currentPOLine.isAttachmentRevised = 'F';
                return Promise.all(promises);
            }
        });
    }
    resetPurchaseDataFilters() {
        let userData = this.dataService.getUser().getUserData();
        this.purchaseData = {};
        //Main Page Variables
        this.purchaseData.poNumber = "";
        this.purchaseData.releaseNumber = "";
        this.purchaseData.poLine = "";
        //this.purchaseData.shipmentNumber = "";
        this.purchaseData.businessUnit = "";

        // Search Parameters
        this.purchaseData.poNumberSearch = "";
        this.purchaseData.poLineNumSearch = "";
        this.purchaseData.partNumSearch = "";
        this.purchaseData.releaseNumSearch = "";
        //this.purchaseData.shipNumSearch = "";
        this.purchaseData.altPartNumSearch = "";
        this.purchaseData.mfgPartNumSearch = "";
        this.purchaseData.supplierPartNumSearch = "";
        this.purchaseData.supplierSearch = userData.restrictSupplier || "";
        this.purchaseData.siteCodeSearch = userData.restrictSupplier ? userData.restrictSupplierSite : "";
        this.purchaseData.commodityCode = "";
        this.purchaseData.partFamily = "";
        this.purchaseData.partCriticalityCode = "";
        this.purchaseData.partGroup = "";
        this.purchaseData.routeCode = "";
        this.purchaseData.contractHeader = "";
        this.purchaseData.contractLineItem = "";
        this.purchaseData.priorityRating = "";
        this.purchaseData.planningStatus = "";
        this.purchaseData.dateScheduled = null;
        this.purchaseData.poLineStatus = "";
        this.purchaseData.dateOriginallyPromised = null;
        this.purchaseData.purchaseType = "";
        this.purchaseData.dateProcessed = null;
        this.purchaseData.transactionStatus = "";
        this.purchaseData.inspectionRequired = undefined;
        this.purchaseData.dateMrpNeeded = null;
        this.purchaseData.activeStatus = true;
    }

    dateToFrmtDate(dateObj) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring( 0, pad.length - str.length ) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = ( month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    mapToQueryFields() {
        let params = this.getParamBase();

        params.poNumber = this.purchaseData.poNumberSearch;
        params.poLine = this.purchaseData.poLineNumSearch;
        params.partNumber = this.purchaseData.partNumSearch;
        params.altPartNumber = this.purchaseData.altPartNumSearch;
        params.mfgPartNumber = this.purchaseData.mfgPartNumSearch;
        params.supplierPartNumber = this.purchaseData.supplierPartNumSearch;
        //if ( this.purchaseData.supplierSearch.length > 0 ) {
        params.supplier = [ this.purchaseData.supplierSearch ];
        //}
        params.siteCode = this.purchaseData.siteCodeSearch;
        params.partFamily = this.purchaseData.partFamily;
        params.partCriticalityCode = this.purchaseData.partCriticalityCode;
        params.commodityCode = this.purchaseData.commodityCode;
        params.partGroup = this.purchaseData.partGroup;
        params.routeCode = this.purchaseData.routeCode;
        params.dateScheduled = this.purchaseData.dateScheduled ? this.dateToFrmtDate(this.purchaseData.dateScheduled) : null;
        params.dateOriginallyPromised = this.purchaseData.dateOriginallyPromised ? this.dateToFrmtDate(this.purchaseData.dateOriginallyPromised) : null;
        params.dateProcessed = this.purchaseData.dateProcessed ? this.dateToFrmtDate(this.purchaseData.dateProcessed) : null;
        params.poLineStatus = this.purchaseData.poLineStatus;
        params.inspRequired = this.BooleanToTF(this.purchaseData.inspectionRequired);
        params.planningStatus = this.purchaseData.planningStatus;
        params.purchaseType = this.purchaseData.purchaseType;
        params.contractHeader = this.purchaseData.contractHeader;
        params.contractLineItem = this.purchaseData.contractLineItem;
        params.priorityRating = this.purchaseData.priorityRating;
        params.transactionStatus = this.purchaseData.transactionStatus;
        params.releaseNumber = this.purchaseData.releaseNumSearch;
        //params.shipmentNumber = this.purchaseData.shipNumSearch;
        params.dateMrpNeeded = this.purchaseData.dateMrpNeeded ? this.dateToFrmtDate(this.purchaseData.dateMrpNeeded) : null;

        return params;
    }

    getClausesGridColumns(lang, isShipmentReadOnly) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'releaseNumber',
                "allowEditing": false,
                "caption":      lang.RELEASE_NUM,
            },
            {
                "alignment":    'center',
                "dataField":    'poLine',
                "allowEditing": false,
                "caption":      lang.PO_LINE_NUMBER,
            },
            {
                "alignment":    'center',
                "dataField":    'shipmentNumber',
                "allowEditing": !isShipmentReadOnly,
                "caption":      lang.SHIPMENT_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'clauseCode',
                "caption":   lang.CLAUSE_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'clauseDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "allowEditing": false,
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT,
            }
        ];

        return columns;
    }
    getReceiptsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'dateReceived',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'transactionType',
                "caption":   lang.TRANSACTION_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT,
            },
            {
                "alignment": 'center',
                "dataField": 'poDistributionId',
                "caption":   lang.PO_DISTRIBUTION_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "caption":   lang.PROJECT_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'taskId',
                "caption":   lang.TASK_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOrdered',
                "caption":   lang.QUANTITY_ORDERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyDelivered',
                "caption":   lang.QUANTITY_DELIVERED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyCancelled',
                "caption":   lang.QUANTITY_CANCELED,
            },
            {
                "alignment": 'center',
                "dataField": 'inspStatus',
                "caption":   lang.INSPECTION_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption":   lang.HOST_LAST_IMPORT_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION,
            },
            {
                "alignment": 'center',
                "dataField": 'hostMrpType',
                "caption":   lang.HOST_MRP_TYPE,
            }
        ];
        return columns;
    }

    getGridViewGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNumber',
                "caption":   lang.RELEASE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'inspRequired',
                "caption":   lang.INSPECTION_REQUIRED,
            },
            {
                "alignment": 'center',
                "dataField": 'rStatus',
                "caption":   lang.RECORD_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'transactionStatus',
                "caption":   lang.TRANSACTION_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'altPartNumber',
                "caption":   lang.ALT_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.PART_DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'partFamily',
                "caption":   lang.PART_FAMILY,
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'purchaseType',
                "caption":   lang.PURCHASE_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'contractHeader',
                "caption":   lang.CONTRACT_HEADER,
            },
            {
                "alignment": 'center',
                "dataField": 'contractLineItem',
                "caption":   lang.CONTRACT_LINE_ITEM,
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY_RATING,
            },
            {
                "alignment": 'center',
                "dataField": 'poLineStatus',
                "caption":   lang.PO_LINE_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'commodityCode',
                "caption":   lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang.DATE_PROCESSED,
            },
            {
                "alignment": 'center',
                "dataField": 'planningStatus',
                "caption":   lang.PLANNING_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption":   lang.SUPPLIER_PART_NUMBER,
            }
        ];
        return columns;
    }

    getShipmentsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'shipmentNumber',
                "caption":   lang.SHIPMENT_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'shipmentQuantity',
                "caption":   lang.SHIPMENT_QTY,
            },
            {
                "alignment": 'center',
                "dataField": 'scheduleDate',
                "dataType":  'date',
                "caption":   lang.DATE_SCHEDULED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateMrpNeeded',
                "dataType":  'date',
                "caption":   lang.DATE_MRP_NEEDED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateOrigPromised',
                "dataType":  'date',
                "caption":   lang.DATE_ORIGINALLY_PROMISED,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];

        return columns;
    }

    getPoAuditTrailListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'routeCode',
            "caption":   lang.ROUTE_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'planningStatus',
            "caption":   lang.PLANNING_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'inspRequired',
            "caption":   lang.INSPECTION_REQUIRED
        },
        {
            "alignment": 'center',
            "dataField": 'revision',
            "caption":   lang.REVISION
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
        ];
        return columns;
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();
        let activeStatus = 'A';
        if (!this.purchaseData.activeStatus) {
            activeStatus = 'I';
        }
        this.currentlyActive = this.purchaseData.activeStatus;
        return {
            "loginId":            userData.loginId,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "rStatus":            activeStatus
        };
    }

    getSpecificRemarks(mtsn) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        let params = this.getParamBase();
        params.rStatus = 'A';
        params.moduleType = "RI";
        params.mtsn = mtsn;
        $log.info('getSpecificRemarks', params);

        return this.dataService.getMemo(params).then(result => result.data);
    }

    getClauseIDNotes(mtsn) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        let params = this.getParamBase();
        params.rStatus = 'A';
        params.moduleType = "RI";
        params.mtsn = mtsn;
        $log.info('getClauseIDNotes', params);

        return this.dataService.getMemo(params).then(result => result.data);
    }

    getRIMemoText(mtsn) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        let params = this.getParamBase();
        params.rStatus = 'A';
        params.moduleType = "RI";
        params.mtsn = mtsn;

        return this.dataService.getMemo(params).then(result => result.data);
    }

    processMassUpdate(params) {
        this.unprocessedMassUpdateMessage = "";
        this.MassUpdateData = this.dataService.processMassUpdate(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                angular.element('#purchasingDetailWarningMess').modal('show');
            } else {
                this.massUpdateData = data.data;
                this.poLineList = this.massUpdateData.purchasingDetailList;
                let preventedRecordsMessage = this.massUpdateData.preventedRecordsMessage;
                if (preventedRecordsMessage) {
                    //TODO: The message variable is populating ok, but the message does not display.
                    this.warningMessage = preventedRecordsMessage;
                    angular.element('#purchasingDetailWarningMess').modal('show');
                }
            }
        });
        return this.MassUpdateData;
    }

    getRouteCodeList(params) {
        return this.dataService.getRouteCodeList(params).then(data => {
            let message = data.data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                angular.element('#purchasingDetailWarningMess').modal('show');
            } else {
                this.routeCodeList = data.data;
            }
        });
    }

    deleteClause(params) {
        this.DeleteClauseData = this.dataService.processClauseDelete(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                angular.element('#purchasingDetailWarningMess').modal('show');
                return null;
            } else {
                return data.data;
            }
        });
        return this.DeleteClauseData;
    }

    createClause(params) {
        this.CreateClauseData = this.dataService.processClauseInsert(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                }
                angular.element('#purchasingDetailWarningMess').modal('show');
                return null;
            } else {
                return data.data;
            }
        });
        return this.CreateClauseData;
    }

    updatePD(params) {
        if ( this.userCanEdit ) {
            this.dataService.updatePurchaseDetail(params).then(data => {
                let message = data.data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    }
                    angular.element('#purchasingDetailWarningMess').modal('show');
                } else {
                    this.UpdatePDData = data.data;
                    this.currentPOLine.purchaseNotesMtsn = this.UpdatePDData.riPoLineItem.purchNotesMtsn;
                    this.currentPOLine.routeCode = this.newRouteCode;
                    this.currentPOLine.planningStatus = this.newPlanningStatus;
                    this.currentPOLine.inspRequired = this.BooleanToTF(this.newInspRequired);
                    this.currentPOLine.activeStatus = this.BooleanToAStatus(this.activeStatusToggle);
                    this.currentPOLine.rStatus = this.BooleanToAStatus(this.activeStatusToggle);
                    this.currentPOLine.revision = this.UpdatePDData.riPoLineItem.revision;
                    this.origPoLineNotes = this.currentPOLine.poLineNotes;
                    this.origPoLine = angular.copy(this.currentPOLine);
                }
            });
        }
        return this.UpdatePDData;
    }

    getMenuItemAccessMap(params) {
        return this.dataService.getMenuItemAccessMap(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PurchasingDetailService(dataService);
    }
}
PurchasingDetailService.factory.$inject = [ 'dataService' ];
export default PurchasingDetailService;

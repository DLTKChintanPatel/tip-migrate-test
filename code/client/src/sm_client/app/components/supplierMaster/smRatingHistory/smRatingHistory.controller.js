// LINT_TAG 661B0EF601AFB30A886291DF3A528E98174DACCC413EF99A375A023822D5A1DA
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class SmRatingHistoryController extends SupplierMasterController {
    constructor(smRatingHistoryService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smRatingHistory', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.stateName = $state.current.name;
        this.supplierMasterDomain = suppliermasterdomain;
        this.smRatingHistoryService = smRatingHistoryService;
        this.smRatingHistoryGridContainer = 'smRatingHistoryGridContainer';
        this.smRatingHistGenericName = this.enums.SUPPLIER_MASTER_RATINGHIST_GENERIC_NAME;
        this.smRatingHistoryGridConfig = this.getRatingHistoryGridConfig();
        this.suppliermasterSelectedRow = this.supplierMasterDomain.getSmRecord();
        if (!this.domain.accessMap.tsRatingHistory7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsRatingHistory7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("SRtsRatingHistory7");
        }
        this.isSmRatingViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmRatingViewOnly;
        this.loadRatingHistoryGrid();
        this.showRatingHistoryDetailView = false;
        this.activate();
        this.initUISortingOptions();
        var self = this;
        $scope.$on('SITE_CODE_CHANGED', function (event, arg) {
            //self variable is a workaround to access scope variable in events
            self.loadRatingHistoryGrid();
        });

        $scope.$on('SUPPLIER_CHANGED', function (event, arg) {
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmRatingViewOnly = !self.userCanEdit;
                if ( self.isSmRatingViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }

            self.loadRatingHistoryGrid();
        });
    }

    activate() {
        super.activate();
        this.lookUp = {};
        this.currentRating = {};
        this.applyMenuItemAccess();
    }

    getRatingHistoryGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smRatingHistoryService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };

        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['scrolling'] = {
            'mode': 'virtual'
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let params = {
                    "ratingBySupplier":      true,
                    "ratingByPartNumber":    false,
                    "ratingByCommodityCode": false,
                    "supplier":              e.data.supplier,
                    "ratingMonth":           e.data.ratingMonth,
                    "ratingYear":            e.data.ratingYear,
                    "businessUnit":          e.data.businessUnit,
                    "doNotCalculateRating":  true
                };
                if (this.userData.suppliers) {
                    this.$state.go('app.processmonthlyresults.receivingdelivery', params);
                }
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smRatingHistoryGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };

        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.currentSelectedRowKeys.length > 0) {
                this.currentRating = e.currentSelectedRowKeys[0];
                this.assignViewDataSources(this.historyHeader, this.individualView, this.ratingOverall, this.ratingDelivery, this.ratingQuality, this.riDeliveryPieces, this.riDeliveryLots, this.riQualityPieces, this.riQualityLots, this.ncRating, this.caRating, this.poRatingQty, this.poRatingPct, this.adminDrawerView);
            }
        };

        gridConfig['stateStoring'] = initGridStateStoring(this, this.smRatingHistoryGridContainer, this.smRatingHistGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smRatingHistoryGridContainer, this.smRatingHistGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    loadRatingHistoryGrid() {
        $log.info('loadRatingHistoryGrid');
        let params = {
            "supplier":                 this.domain.currentSupplierNumber,
            "siteCode":                 this.domain.getCurrentSiteCode(),
            "businessUnit":             this.domain.supplierBusinessUnit,
            "securityGroups":           this.userData.securityGroups,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        // TODO this is not the _correct_ value for manageSupplierBySiteCode, it needs to be for the supplierBusinessUnit,
        //    not the user business unit
        this.smRatingHistoryGridData = this.smRatingHistoryService.getSMRatingHistoryData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message.indexOf("exception") >= 0) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.vari[0][data.message];
                    }
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smRatingHistoryGridData = data.supplierRatingList;
                    // this.smPwadmin = data.smPwadmin;
                    // this.domain.setSmPwadmin(this.smPwadmin);
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    switchDetailView() {
        this.showRatingHistoryDetailView = !this.showRatingHistoryDetailView;
        $log.info('switchDetailView', this.showRatingHistoryDetailView);
        if (this.showRatingHistoryDetailView == true) {
            this.loadSMCurrentRatingData();
        }
    }

    // navigateToIdentificationTab(rowData) {
    //     $log.info('navigateToIdentificationTab');
    //     var params = {auditDTO: rowData, fromState: this.fromState};
    //     $log.info('navigateToCaIdentification', params);
    //     super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
    //     this.navigateToIdentification(params);
    // }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsHistoryHeaderView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.historyHeader.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsIndividualView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.individualView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsRatingOverallView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.ratingOverall.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsRatingDeliveryView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.ratingDelivery.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsRatingQualityView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.ratingQuality.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsRiDeliveryPiecesView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.riDeliveryPieces.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsRiDeliveryLotsView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.riDeliveryLots.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsRiQualityPiecesView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.riQualityPieces.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsRiQualityLotsView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.riQualityLots.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsNcRatingView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.NcRating.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsCaRatingView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.CaRating.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsPoQuantityView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.CaRating.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
        this.sortableOptionsPoPercentageView = {
            "connectWith": '#SMRatingHistoryDetailParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.CaRating.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };
    }

    assignViewDataSources(historyHeader, individualView, ratingOverall, ratingDelivery, ratingQuality, riDeliveryPieces, riDeliveryLots, riQualityPieces, riQualityLots, ncRating, caRating, poRatingQty, poRatingPct, adminDrawerView) {
        $log.info('assignViewDataSources');
        this.assignUILayoutDataSources(historyHeader);    // non-collapsed
        this.assignUILayoutDataSources(individualView);   // Blended - Rating Last Calculated
        this.assignUILayoutDataSources(ratingOverall);    // Blended - Overall column
        this.assignUILayoutDataSources(ratingDelivery);   // Blended - Delivery column
        this.assignUILayoutDataSources(ratingQuality);    // Blended - Quality column
        this.assignUILayoutDataSources(riDeliveryPieces); // Receiving?
        this.assignUILayoutDataSources(riDeliveryLots);   // Receiving?
        this.assignUILayoutDataSources(riQualityPieces);  // Receiving?
        this.assignUILayoutDataSources(riQualityLots);    // Receiving?
        this.assignUILayoutDataSources(ncRating);         // NC/CA?
        this.assignUILayoutDataSources(caRating);         // NC/CA?
        this.assignUILayoutDataSources(poRatingQty);      // PO?
        this.assignUILayoutDataSources(poRatingPct);      // PO?
        this.assignUILayoutDataSources(adminDrawerView);  // empty
    }

    loadUILayout() {
        $log.info('loadUILayout');
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.historyHeader, this.individualView, this.ratingOverall, this.ratingDelivery, this.ratingQuality, this.riDeliveryPieces, this.riDeliveryLots, this.riQualityPieces, this.riQualityLots, this.ncRating, this.caRating, this.poRatingQty, this.poRatingPct, this.adminDrawerView ];
        this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    }

    loadSMCurrentRatingData() {
        $log.info('loadSMCurrentRatingData');
        this.loadUILayout();
        this.assignViewDataSources(this.historyHeader, this.individualView, this.ratingOverall, this.ratingDelivery, this.ratingQuality, this.riDeliveryPieces, this.riDeliveryLots, this.riQualityPieces, this.riQualityLots, this.ncRating, this.caRating, this.poRatingQty, this.poRatingPct, this.adminDrawerView);
        // if(this.suppliermasterSelectedRow){
        //     this.loadCurrentRatings();
        // }
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];
        this.historyHeader = [
            {
                "id":             "siteCode",
                "elementType":    "input",
                "displayLabelID": "SITE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "siteCode",
            },
            {
                "id":             "ratingMonth",
                "elementType":    "input",
                "displayLabelID": "RATING_MONTH",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "ratingMonth",
            },
            {
                "id":             "ratingYear",
                "elementType":    "input",
                "displayLabelID": "RATING_YEAR",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "ratingYear",
            },
            {
                "id":             "riActivity",
                "elementType":    "input",
                "displayLabelID": "RI_ACTIVITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "riActivity",
            },
            {
                "id":             "ncActivity",
                "elementType":    "input",
                "displayLabelID": "NC_ACTIVITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "ncActivity",
            },
            {
                "id":             "poActivity",
                "elementType":    "input",
                "displayLabelID": "PO_ACTIVITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poActivity",
            }
        ];

        this.individualView = [
            {
                "id":             "riQuality",
                "elementType":    "input",
                "displayLabelID": "RI_QUALITY_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "riQuality",
            },
            {
                "id":             "riDelivery",
                "elementType":    "input",
                "displayLabelID": "RI_DELIVERY_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "riDelivery",
            },
            {
                "id":             "poDelivery",
                "elementType":    "input",
                "displayLabelID": "PO_DELIVERY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poDelivery",
            },
            {
                "id":             "dpmo",
                "elementType":    "input",
                "displayLabelID": "DPM_OVERALL_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "dpmo",
            },
            {
                "id":             "ncOverallFinal",
                "elementType":    "input",
                "displayLabelID": "FINAL_NC_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "ncOverallFinal",
            },
            {
                "id":             "caRate",
                "elementType":    "input",
                "displayLabelID": "CA_FINAL_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "caRate",
            },
            {
                "id":             "qmiOverall",
                "elementType":    "input",
                "displayLabelID": "QMI_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "qmiOverall",
            }
        ];

        this.ratingOverall = [
            {

                "id":             "overall1Month",
                "elementType":    "input",
                "displayLabelID": "OVERALL_1_MONTH",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "overall1Month",
            },
            {
                "id":             "overall3Month",
                "elementType":    "input",
                "displayLabelID": "OVERALL_3_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "overall3Month",
            },
            {
                "id":             "overall6Month",
                "elementType":    "input",
                "displayLabelID": "OVERALL_6_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "overall6Month",
            },
            {
                "id":             "overall12Month",
                "elementType":    "input",
                "displayLabelID": "OVERALL_12_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "overall12Month",
            }
        ];

        this.ratingDelivery = [
            {
                "id":             "delivery1Month",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_1_MONTH",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "delivery1Month",
            },
            {
                "id":             "delivery3Month",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_3_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "delivery3Month",
            },
            {
                "id":             "delivery6Month",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_6_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "delivery6Month",
            },
            {
                "id":             "delivery12Month",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_12_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "delivery12Month",
            }
        ];

        this.ratingQuality = [
            {
                "id":             "quality1Month",
                "elementType":    "input",
                "displayLabelID": "QUALITY_1_MONTH",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "quality1Month",
            },
            {
                "id":             "quality3Month",
                "elementType":    "input",
                "displayLabelID": "QUALITY_3_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "quality3Month",
            },
            {
                "id":             "quality6Month",
                "elementType":    "input",
                "displayLabelID": "QUALITY_6_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "quality6Month",
            },
            {
                "id":             "quality12Month",
                "elementType":    "input",
                "displayLabelID": "QUALITY_12_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "quality12Month",
            }
        ];

        this.riDeliveryPieces = [
            {
                "id":             "piecesTotal",
                "elementType":    "input",
                "displayLabelID": "PIECES_RECEIVED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "piecesTotal",
            },
            {
                "id":             "piecesEarly",
                "elementType":    "input",
                "displayLabelID": "PIECES_RECEIVED_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "piecesEarly",
            },
            {
                "id":             "piecesLate",
                "elementType":    "input",
                "displayLabelID": "PIECES_RECEIVED_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "piecesLate",
            },
            {
                "id":             "qtyPercentEarly",
                "elementType":    "input",
                "displayLabelID": "PCT_PIECES_RECEIVED_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "qtyPercentEarly",
            },
            {
                "id":             "qtyPercentLate",
                "elementType":    "input",
                "displayLabelID": "PCT_PIECES_RECEIVED_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "qtyPercentLate",
            },
            {
                "id":             "qtyPercentOnTime",
                "elementType":    "input",
                "displayLabelID": "PCT_PIECES_RECEIVED_ONTIME",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "qtyPercentOnTime",
            },
            {
                "id":             "riDelivery",
                "elementType":    "input",
                "displayLabelID": "RI_DELIVERY_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "riDelivery",
            }
        ];

        this.riDeliveryLots = [
            {
                "id":             "lotTotal",
                "elementType":    "input",
                "displayLabelID": "LOTS_RECEIVED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotTotal",
            },
            {
                "id":             "lotEarly",
                "elementType":    "input",
                "displayLabelID": "LOTS_RECEIVED_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotEarly",
            },
            {
                "id":             "lotLate",
                "elementType":    "input",
                "displayLabelID": "LOTS_RECEIVED_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotLate",
            },
            {
                "id":             "lotPercentEarly",
                "elementType":    "input",
                "displayLabelID": "PCT_LOTS_RECEIVED_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotPercentEarly",
            },
            {
                "id":             "lotPercentLate",
                "elementType":    "input",
                "displayLabelID": "PCT_LOTS_RECEIVED_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotPercentLate",
            },
            {
                "id":             "lotPercentOnTime",
                "elementType":    "input",
                "displayLabelID": "PCT_LOTS_RECEIVED_ONTIME",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotPercentOnTime",
            }
        ];

        this.riQualityPieces = [
            {
                "id":             "piecesAccept",
                "elementType":    "input",
                "displayLabelID": "PIECES_ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "piecesAccept",
            },
            {
                "id":             "piecesReject",
                "elementType":    "input",
                "displayLabelID": "PIECES_REJECTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "piecesReject",
            },
            {
                "id":             "piecesPercentAccept",
                "elementType":    "input",
                "displayLabelID": "PCT_PIECES_ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "piecesPercentAccept",
            }
        ];

        this.riQualityLots = [
            {
                "id":             "lotAccept",
                "elementType":    "input",
                "displayLabelID": "LOTS_ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotAccept",
            },
            {
                "id":             "lotReject",
                "elementType":    "input",
                "displayLabelID": "LOTS_REJECTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotReject",
            },
            {
                "id":             "lotPercentAccept",
                "elementType":    "input",
                "displayLabelID": "PCT_LOTS_ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "lotPercentAccept",
            },
            {
                "id":             "riQuality",
                "elementType":    "input",
                "displayLabelID": "RI_QUALITY_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "riQuality",
            },
            {
                "id":             "dpmo",
                "elementType":    "input",
                "displayLabelID": "DPM_OVERALL_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "dpmo",
            }
        ];

        this.ncRating = [
            {
                "id":             "ncOverallLots",
                "elementType":    "input",
                "displayLabelID": "LOTS_RATED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "ncOverallLots",
            },
            {
                "id":             "ncOverallPieces",
                "elementType":    "input",
                "displayLabelID": "PIECES_RATED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "ncOverallPieces",
            },
            {
                "id":             "ncOverallFinal",
                "elementType":    "input",
                "displayLabelID": "FINAL_NC_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "ncOverallFinal",
            }
        ];

        this.caRating = [
            {
                "id":             "caTotal",
                "elementType":    "input",
                "displayLabelID": "NUMBER_ISSUED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "caTotal",
            },
            {
                "id":             "caLateResponse",
                "elementType":    "input",
                "displayLabelID": "LATE_RESPONSES",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "caLateResponse",
            },
            {
                "id":             "caLateAction",
                "elementType":    "input",
                "displayLabelID": "LATE_ACTIONS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "caLateAction",
            },
            {
                "id":             "caRate",
                "elementType":    "input",
                "displayLabelID": "CA_FINAL_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "caRate",
            }
        ];

        this.poRatingQty = [
            {
                "id":             "poQtyOrdered",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_ORDERED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poQtyOrdered",
            },
            {
                "id":             "poQtyReceived",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_RECEIVED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poQtyReceived",
            },
            {
                "id":             "poQtyOutstanding",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_OUTSTANDING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poQtyOutstanding",
            },
            {
                "id":             "poQtyEarly",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poQtyEarly",
            },
            {
                "id":             "poQtyLate",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poQtyLate",
            }
        ];

        this.poRatingPct = [
            {
                "id":             "poPercentOutstanding",
                "elementType":    "input",
                "displayLabelID": "PCT_OUTSTANDING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poPercentOutstanding",
            },
            {
                "id":             "poPercentEarly",
                "elementType":    "input",
                "displayLabelID": "PCT_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poPercentEarly",
            },
            {
                "id":             "poPercentLate",
                "elementType":    "input",
                "displayLabelID": "PCT_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poPercentLate",
            },
            {
                "id":             "poDelivery",
                "elementType":    "input",
                "displayLabelID": "PO_DELIVERY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "currentRating",
                "bindValue":      "poDelivery",
            }
        ];
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmRatingViewOnly = true;
        this.gridCanEdit = false;
    }
}

export default SmRatingHistoryController;

'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class SmReportSetupController extends SupplierMasterController {
    constructor(smReportSetupService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smReportSetup', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.location = $location;
        this.smReportSetupService = smReportSetupService;
        this.activate();
        this.initUISortingOptions();
        this.loadSMReportSetupData();
        this.userData = this.dataService.getUser().getUserData();
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        if (!this.domain.accessMap.tsReportSetup7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { data: this.warningMessage });  
        } else if (this.domain.accessMap.tsReportSetup7 == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.setReportViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || this.domain.getSupplierBusinessUnit() != this.userData.businessUnit);
        this.lookupCodes = {};

        if (this.vari) {
            this.populateCodes();
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.populateCodes();
            });
        }


        if (this.domain.currentSupplierNumber && this.domain.supplierBusinessUnit && this.domain.currentSiteCode) {
            $log.info("getting report setup info")
            let vendorReportSetupRequestDTO = {
                businessUnit: this.domain.supplierBusinessUnit,
                siteCode: this.domain.currentSiteCode,
                supplierNumber: this.domain.currentSupplierNumber,
                rStatus: "A"
            };
            this.dataService.getReportSetupRecord(vendorReportSetupRequestDTO)
                .then(data => {
                    $log.info("reportSetup: ", data);
                    this.smRecord = data.data;
                    if (this.smRecord && this.smRecord.gvendorReportSetupPk > 0) {
                        this.smRecord.isSmUpdating = "T";
                        this.smRecord.isSmCreating = "F";
                    } else {
                        this.smRecord.isSmUpdating = "F";
                        this.smRecord.isSmCreating = "T";
                    }
                    this.smRecord.isCommentsRevised = "F";
                    this.lookupCodes.alertUseRate = this.smRecord.alertUseRate;
                    this.loadUILayout();
                });
        } else {
            this.smRecord.isSmUpdating = "F";
            this.smRecord.isSmCreating = "T";
            this.emptySiteInfo();
            this.setDefaultValues();
        }

        var self = this;
        $scope.$on('SUPPLIER_CHANGED', (event) => {
            $log.info("smReportSetup SUPPLIER_CHANGED");
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.setReportViewOnly = !self.userCanEdit;
                if ( self.setReportViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, {reload: self.stateName});
                }
            }
            let vendorReportSetupRequestDTO = {
                businessUnit: self.domain.supplierBusinessUnit,
                siteCode: self.domain.currentSiteCode,
                supplierNumber: self.domain.currentSupplierNumber,
                rStatus: "A"
            };
            self.dataService.getReportSetupRecord(vendorReportSetupRequestDTO)
                .then(data => {
                    $log.info("reportSetup: ", data);
                    self.smRecord = data.data;
                    self.smRecord.isSmUpdating = "T";
                    self.smRecord.isSmCreating = "F";
                    self.smRecord.isCommentsRevised = "F";
                    self.lookupCodes.alertUseRate = self.smRecord.alertUseRate;
                    self.loadUILayout();
                });
        });

        $scope.$on('SITE_CODE_CHANGED', (event) => {
            $log.info("smReportSetup SITE_CODE_CHANGED");
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.setReportViewOnly = !self.userCanEdit;
                if ( self.setReportViewOnly ) {
                    self.setScreenViewOnly();
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, {reload: self.stateName});
                }
            }
            let vendorReportSetupRequestDTO = {
                businessUnit: self.domain.supplierBusinessUnit,
                siteCode: self.domain.currentSiteCode,
                supplierNumber: self.domain.currentSupplierNumber,
                rStatus: "A"
            };
            self.dataService.getReportSetupRecord(vendorReportSetupRequestDTO)
                .then(data => {
                    $log.info("reportSetup: ", data);
                    self.smRecord = data.data;
                    self.smRecord.isSmUpdating = "T";
                    self.smRecord.isSmCreating = "F";
                    self.smRecord.isCommentsRevised = "F";
                    self.lookupCodes.alertUseRate = self.smRecord.alertUseRate;
                    self.loadUILayout();
                });
        });
    }

    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.smRecord = {};
        this.smReportSetupData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            connectWith: '#SMReportSetupParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#SMReportSetupParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }
    // loadUILayout() {

    //     this.defaultUiFields();
    //     let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //     this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);      
    // }

    assignViewDataSources(criticalView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(adminDrawerView);

    }

    populateCodes() {

        this.lookupCodes.alertUseRateOptions = [
            { id: "O01", name: this.vari[0].OVERALL_1_MONTH },
            { id: "O03", name: this.vari[0].OVERALL_3_MONTH },
            { id: "O06", name: this.vari[0].OVERALL_6_MONTH },
            { id: "O12", name: this.vari[0].OVERALL_12_MONTH },
            { id: "Q01", name: this.vari[0].QUALITY_1_MONTH },
            { id: "Q03", name: this.vari[0].QUALITY_3_MONTH },
            { id: "Q06", name: this.vari[0].QUALITY_6_MONTH },
            { id: "Q12", name: this.vari[0].QUALITY_12_MONTH },
            { id: "D01", name: this.vari[0].DELIVERY_1_MONTH },
            { id: "D03", name: this.vari[0].DELIVERY_3_MONTH },
            { id: "D06", name: this.vari[0].DELIVERY_6_MONTH },
            { id: "D12", name: this.vari[0].DELIVERY_12_MONTH }
        ];
    }

    defaultUiFields() {
        $log.info("defaultUiFields");
        this.adminDrawerView = [];
        this.criticalView = [
            {
                id: "vqualFirst",
                elementType: "input",
                displayLabelID: "FIRST_NAME",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "vqualFirst",
                maxlength: "20"
            },
            {
                id: "vqualLast",
                elementType: "input",
                displayLabelID: "LAST_NAME",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "vqualLast",
                maxlength: "30"
            },
            {
                id: "vqualEmail",
                elementType: "input",
                displayLabelID: "EMAIL",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "vqualEmail",
                maxlength: "100"
            },
            {
                id: "dlvrPrfmTrgt",
                elementType: "number",
                displayLabelID: "DELIVERY_PERFORMANCE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "dlvrPrfmTrgt"
            },
            {
                id: "qltyPrfmTrgt",
                elementType: "number",
                displayLabelID: "QUALITY_PERFORMANCE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "qltyPrfmTrgt"
            },
            {
                id: "letterGroup",
                elementType: "input",
                displayLabelID: "DISTRIBUTION_GROUP",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "letterGroup",
                maxlength: "3"
            },
            {
                id: "useAlertRating",
                elementType: "checkbox",
                displayLabelID: "OVERWRITE_DEFAULT_RATING_ALERT",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "useAlertRating"
            },
            {
                id: "ratingAlertUser",
                elementType: "input",
                displayLabelID: "EMAIL_LOGIN",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "ratingAlertUser"
            },
            {
                id: "alertUseRate",
                elementType: "dropdownOper",
                displayLabelID: "NOTIFICATION_RATING",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                drawRedBorder: false,
                bindValue: "alertUseRate",
                dataSourceName: "lookupCodes",
                dropdownselection: "alertUseRateOptions"
            },
            {
                id: "alertRatingPercnt",
                elementType: "number",
                displayLabelID: "SEND_RATING_ALERT_NOTIFICATION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "alertRatingPercnt"
            }
        ];
        this.standardView = [];

    }

    loadSMReportSetupData() {
        this.bindDataToScreen();
    }

    processReportSetup(path) {
        this.location.path(path);
    };

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        this.loadUILayout();
    }

    navigateToReportSetup(params) {
        this.$state.go('app.suppliermaster.smreportsetup', params);
    }

    saveData() {
        if (this.validateRequiredField()) {
            this.smRecord.alertUseRate = this.lookupCodes.alertUseRate;
            this.smRecord.businessUnit = this.smRecord.businessUnit ? this.smRecord.businessUnit : this.domain.getSupplierBusinessUnit();
            let smRecordParams = angular.copy(this.smRecord);
            smRecordParams.supplier = this.domain.getCurrentSupplierNumber();
            smRecordParams.siteCode = this.domain.getCurrentSiteCode();
            if ( smRecordParams.vqualEmail ) {
                smRecordParams.destByEmail = 'T';
            } else {
                smRecordParams.destByEmail = 'F';
            }
            smRecordParams.destByFax = 'F';
            smRecordParams.destByPrinter = 'F';
            if ( smRecordParams.useAlertRating !== 'T' ) {
                smRecordParams.useAlertRating = 'F';
            }
            smRecordParams.rstatus = 'A';
            this.dataService.saveReportSetupRecord(smRecordParams)
                .then(data => {
                    $log.info('Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.eraseRedBorders();
                        this.assignViewDataSources(this.criticalView, this.adminDrawerView);
                    }
                });
        } else {
            this.drawRedBorders();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.setReportViewOnly = true;
        let combinedArrayOfAllSection = [this.criticalView, this.standardView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    /**Validate required fields */
    validateRequiredField() {
        let isValid = true;
        if (this.smRecord.useAlertRating == "T"){
            if(!this.smRecord.ratingAlertUser || !this.smRecord.alertRatingPercnt){
                isValid = false;
            } 
        }
        if ( !this.lookupCodes.alertUseRate ) {
            isValid = false;
        }

        // if (this.lookUpUIElementById["useAlertRating"].isRequired && !this.smRecord.useAlertRating) {
        //     isValid = isValid ? false : isValid;
        // }
        // if (this.lookUpUIElementById["alertUseRate"].isRequired && !this.smRecord.alertUseRate) {
        //     isValid = isValid ? false : isValid;
        // }
        if (!isValid) {
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {

        if (this.lookUpUIElementById["alertUseRate"].isRequired && !this.smRecord.alertUseRate) {
            this.lookUpUIElementById["alertUseRate"].drawRedBorder = true;
        } else {
            this.lookUpUIElementById["alertUseRate"].drawRedBorder = false;
        }
    }


    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["alertUseRate"].drawRedBorder = false;
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {
        ;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        let smType = this.smRecord.smType
        let params = {
            loginId: this.userData.loginId,
            screenName: 'smReportSetup',
            typeCode: smType,
            businessUnit: this.domain.supplierBusinessUnit
        }
        super.loadUILayout(params).then(result => {
            if (result && angular.isString(result.layoutObject)) {
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if (uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if (uiLayoutObj.criticalView) {
                        this.criticalView = uiLayoutObj.criticalView;
                    }
                    if (uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = uiLayoutObj.adminDrawerView;
                    }
                } else {
                    this.defaultUiFields();
                }
            }
            else {
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:" + params.screenName + " type:" + smType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assignViewDataSources(this.criticalView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if (this.smRecord) {
                if (this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW') {
                    this.setScreenViewOnly();
                }
            }
            this.drawAsterisks();
            this.applyMenuItemAccess();
            if ( this.setReportViewOnly ) {
                this.setScreenViewOnly();
            }    
        });
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let smType = this.smRecord.smType

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView };
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 

        let params = {
            loginId: this.userData.loginId,
            screenName: this.name,
            typeCode: smType,
            businessUnit: this.userData.businessUnit,
            layoutObject: uiLayoutString
        }
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }

    emptySiteInfo() {

        // reportsetupTab
        this.smRecord.supplier = '';
        this.smRecord.siteCode = '';
        this.smRecord.businessUnit = '';
        this.smRecord.vqualLast = '';
        this.smRecord.vqualLast = '';
        this.smRecord.vqualEmail = '';
        this.smRecord.dlvrPrfmTrgt = 0;
        this.smRecord.qltyPrfmTrgt = 0;
        this.smRecord.letterGroup = '';
        this.smRecord.ratingAlertUser = '';
        this.smRecord.alertUseRate = '';
        this.smRecord.alertRatingPercnt = '';
        this.smRecord.useAlertRating = '';
    }

    setDefaultValues() {

        this.smRecord.businessUnit = this.userData.businessUnit;

        this.smRecord.RStatus = 'I';
        this.smRecord.destByPrinter = 'F';
        this.smRecord.destByEmail = 'T';
        this.smRecord.destByFax = 'F';
        this.smRecord.useAlertRating = 'F';

        //private String letterGroup;
        //private String ratingAlertUser;

        let params = {
            "businessUnit": this.domain.supplierBusinessUnit,
            "supplierCategory": this.domain.currentSupplier.srCategory
            };
        this.dataService.getSrSetup(params).then(data => {
            $log.info("getSrSetup result", data);
            this.smRecord.defaultInternalContact1 = data.data.supplierCategory.defaultInternalContact1; 
            this.smRecord.defaultInternalContact2 = data.data.supplierCategory.defaultInternalContact2;
            this.smRecord.alertUseRate = data.data.supplierCategory.alertUseRate;
            this.smRecord.ratingAlertUser = data.data.supplierCategory.ratingAlertUser;
            this.smRecord.dlvrPrfmTrgt = data.data.supplierCategory.gblDlvrPrfmTrgt;
            this.smRecord.qltyPrfmTrgt = data.data.supplierCategory.gblQltyPrfmTrgt;
            this.setHeaderInfo(this.smRecord);    
        });      

        // let srCategoryReRequestDTO = {
        //     loginId: this.userData.loginId,
        //     businessUnit: this.userData.businessUnit,
        //     supplierCategory: this.domain.smRecords.smResults ? this.domain.smRecords.smResults.srCategory : null
        // };
        // this.dataService.getSrCategoryData(srCategoryReRequestDTO)
        //     .then(data => {
        //         if (data.data.supplierCategory) {
        //             this.smRecord.alertUseRate = data.data.supplierCategory.alertUseRate;
        //             this.smRecord.ratingAlertUser = data.data.supplierCategory.ratingAlertUser;
        //             this.smRecord.dlvrPrfmTrgt = data.data.supplierCategory.gblDlvrPrfmTrgt;
        //             this.smRecord.qltyPrfmTrgt = data.data.supplierCategory.gblQltyPrfmTrgt;
        //             this.setHeaderInfo(this.smRecord);
        //         }
        //     });
    }
    getSrCategoryData(params) {
        return this.doPut('configuration/suppliercategory/get', params);
    }

    clearFields() {
        this.emptySiteInfo();
        this.setDefaultValues();
        this.smRecord.isSmUpdating = "F";
        this.smRecord.isSmCreating = "T";
    }

    updateViews() {
        $log.info('updateViews');
        this.commentsAttachSettings.attachmentGrp = this.smRecord.attachmentGrp;
        this.loadMemoText();
        this.assignViewDataSources(this.criticalView, this.adminDrawerView);
    }

    setScreenViewOnly() {
        this.setReportViewOnly = true;
        let combinedArrayOfAllSection = [this.criticalView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    // onNotificationRatingChange(bindValue, id) {

    //     this.smLineItem.src = 2;
    //     $log.info('we are here');
    //     this.getSupplierSubtiers()
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             if (data.subtierSuppliers.length > 0) {
    //                 this.warningMessage = "Warning: Supplier Number " + this.smRecord.supplier + " " + this.vari[0]["SM_SUBTIER_WARNING"];
    //                 angular.element('#warningMess').modal('show');
    //             }
    //         });
    // }
}
export default SmReportSetupController;

// // LINT_TAG 5E0D5C4996197000854306BDF2A1D9B7911E227191ECF839D0BED18CD745B562
// 'use strict';
// import $log from 'hlog';
// import ComponentController from './components/components.controller';
// import GridController from './components/grid/grid.controller';
// import TreeListController from './components/treeList/treeList.controller';
// import { openOperationFindForm } from './components/common/operationFindForm/operationFindForm.controller';
// import { openAssetTypeStockRoomSelect } from './components/common/assetTypeStockRoomSelect/assetTypeStockRoomSelect.controller';
// import lodash from 'lodash';
// import { gridDoubleClick, gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from './components/grid/grid.controller';
// import { getTreeListInstance } from './components/treeList/treeList.controller';
// import { openMultiOpClockWarningModal } from './components/common/sfeMultiOpClock/sfeMultiOpClock.controller';
// import { runMultiClock } from './components/common/sfeClock/sfeClock.controller';
// import { environment } from '../../environments/environment';
// const REST = new WeakMap(); //TODO: rename this to dataservice, like in the other controllers.
// var context = {};

// class AppController extends ComponentController {
//     constructor($scope, $state, userService, dataService, $stateParams, $q, domain, $timeout, $element, $rootScope) {
//         $('#dropdownAnchor').dropdown();
//         super('app', dataService, $state, $q, $scope);
//         REST.set(this, dataService);
//         this.dataService = dataService;
//         this.timeout = $timeout;
//         //alert(dataService.returnLanguage());
//         this.domain = domain;
//         this.$scope = $scope;
//         this.$q = $q;
//         this.newBU;
//         this.frcPasswordChange = false;
//         this.setURL = function (path) {
//             console.log("set_url=", path);
//             this.$state.go(path); //'app.dashboard'
//         };
//         var self = this;
//         this.megaMenuItem = {};
//         this.openItemsArray = [];
//         this.openedModules = [];
//         this.recursiveSelectionEnabled = false;
//         this.treeViewListGridContainer = 'treeViewListGridContainer';
//         context = this;
//         this.module = [ "AC", "AM", "APQ", "CA", "CH", "DM", "FME", "GT", "IP", "MD", "NC", "RI", "RSK", "SN", "SPC", "SM", "TM", "TCM", "RSK", "CM" ];
//         this.selectedModule = this.module[0];
//         this.getFavoriteTreeView = function (selectedModule) {
//             console.log("selectedModule", selectedModule);
//             switch (selectedModule) {
//                 case 'AC':
//                     self.dmTreeGridList = self.favorite.acMenu;
//                     break;
//                 case 'AM':
//                     self.dmTreeGridList = self.favorite.amMenu;
//                     break;
//                 case 'CA':
//                     self.dmTreeGridList = self.favorite.caMenu;
//                     break;
//                 case 'CH':
//                     self.dmTreeGridList = self.favorite.chMenu;
//                     break;
//                 case 'DM':
//                     self.dmTreeGridList = self.favorite.dmMenu;
//                     break;
//                 case 'FME':
//                     self.dmTreeGridList = self.favorite.fmeMenu;
//                     break;
//                 case 'GT':
//                     self.dmTreeGridList = self.favorite.gtMenu;
//                     break;
//                 case 'IP':
//                     self.dmTreeGridList = self.favorite.ipMenu;
//                     break;
//                 case 'NC':
//                     self.dmTreeGridList = self.favorite.ncMenu;
//                     break;
//                 case 'RI':
//                     self.dmTreeGridList = self.favorite.riMenu;
//                     break;
//                 case 'RSK':
//                     self.dmTreeGridList = self.favorite.rskMenu;
//                     break;
//                 case 'SN':
//                     self.dmTreeGridList = self.favorite.snMenu;
//                     break;
//                 case 'SPC':
//                     self.dmTreeGridList = self.favorite.spcMenu;
//                     break;
//                 case 'SM':
//                     self.dmTreeGridList = self.favorite.smMenu;
//                     break;
//                 case 'TM':
//                     self.dmTreeGridList = self.favorite.tmMenu;
//                     break;
//                 case 'MD':
//                     self.dmTreeGridList = self.favorite.mdMenu;
//                     break;
//                 case 'APQ':
//                     self.dmTreeGridList = self.favorite.apqMenu;
//                     break;
//                 case 'TCM':
//                     self.dmTreeGridList = self.favorite.tcmMenu;
//                     break;
//                 case 'CM':
//                     self.dmTreeGridList = self.favorite.cmMenu;
//                     break;
//                 default:
//                     self.dmTreeGridList = [];
//                     break;
//             }
//             self.userCanEditFavorites = true;
//             self.treeListOptions = self.getTreeListGridConfig();
//         };

//         this.disableGT = true;
//         this.loadGtAllAccessItem = true;

//         this.favorite = {};
//         this.selectedFavoriteMenu = [];

//         this.isManageFavorites = false;
//         this.isFavorite = false;
//         this.isMegaMenu = false;
//         this.isSelectFavoriteModalOpen = false;

//         this.tipQaVersion = "";
//         this.tipQaBuildDate = "";
//         this.tipQAServerName = "";
//         this.userService = userService;
//         this.loginId;
//         this.password;
//         this.newpassword;
//         this.confirmpassword;
//         this.message;
//         this.error;
//         this.hasSelectedSerials = false;
//         this.hasSerials = false;
//         this.hasOnlyOneSerials = false;
//         this.enableAutoSelected = false;
//         this.isAllSelectedButton = false;
//         this.currentPage = 0;
//         this.pageSize = 50;
//         this.allSelected = false;
//         this.allowSubmit = false;
//         this.ShowDashboard = false;
//         this.ClockOffCompletingSFEOP = false;
//         this.vari;
//         this.numberOfPagesSN;
//         this.selectedSerialNumbers = [];
//         this.workOrderData = "";
//         this.selectedLang;
//         this.MRUData;
//         this.isSelectedBU = false;
//         this.vari = [ {} ];
//         this.languageArray = [];
//         this.languageCodeArray = [];
//         this.companyName;
//         this.vari[0].WORK_ORDER = "LOADING...";
//         this.vari[0].PART_NUMBER = "LOADING...";
//         this.vari[0].ORDER_QTY = "LOADING...";
//         this.vari[0].OPERATION = "LOADING...";
//         this.vari[0].STEP = "LOADING...";
//         this.vari[0].SUB_STEP = "LOADING...";
//         this.vari[0].NONCONFORMANCE = "LOADING...";
//         this.vari[0].TRACEABLE_CONFIGURATION = "LOADING...";
//         this.vari[0].IP_INSPECTION = "LOADING...";
//         this.vari[0].WO_STATUS = "LOADING...";
//         this.vari[0].SELECT_LANGUAGE = "LOADING...";
//         this.vari[0].SELECT_BUSINESS_UNIT = "LOADING...";
//         this.vari[0].CHANGE_PASSWORD = "LOADING...";
//         this.vari[0].LOGOUT = "LOADING..";
//         this.vari[0].WORKLIST = "LOADING...";
//         this.vari[0].SERIAL_NUMBERS = "LOADING...";
//         this.headerBusinessUnitImage;
//         this.userObj = {};
//         this.allowDashboardConfig = false;
//         this.selectedStockRoom = null;
//         this.gtStockRoomList = [];
//         this.gtMenuItemAccess = {};
//         this.buHomeScreenAttachSettings = {
//             "isViewOnly":          true,
//             "moduleType":          "AC",
//             "canInsertAttachment": true,
//             "maxAttachmentSize":   0,
//             "allowProprietary":    false,
//             "canShowProprietary":  false,
//             "businessUnit":        "",
//             "attachmentGrp":       0,
//             "viewingDoc":          false
//         };

//         this.sessionTimoutCounter = -1;

//         $(document).ready(function () {
//             $(".page-sidebar .page-sidebar-menu > li").click(function () {
//                 $(".page-sidebar .page-sidebar-menu > li").removeClass("active");
//                 $(this).addClass("active");
//             });
//         });

//         $(document).keydown(function (e) {
//             let isEscape = false;
//             if (e.isComposing || e.keyCode === 229) {
//                 return;
//             }
//             if ("Key" in e) {
//                 isEscape = (e.key === "Escape" || e.key === "Esc");
//             } else {
//                 isEscape = (e.keyCode === 27);
//             }
//             if (isEscape) {
//                 console.log('Escape Pressed');
//                 self.dataService.forceHideLoadingModal();
//                 self.$scope.$parent.$broadcast('ESCAPE_PRESSED_MODAL_CLOSED');
//                 console.log('Modal closing success');
//             } else {
//                 console.log('KeyCode : ' + e.keyCode);
//                 switch (e.keyCode) {
//                     case 116: //F5 button
//                         e.returnValue = false;
//                         e.keyCode = 0;
//                         return false;

//                     case 82: //R button
//                         if (e.ctrlKey) {
//                             e.returnValue = false;
//                             e.keyCode = 0;
//                             return false;
//                         }
//                         break;
//                     case 46: //DEL Button
//                         self.$scope.$parent.$broadcast('DEL_BUTTON_PRESSED');
//                         break;
//                     case 81:    //Q key
//                         if (e.altKey) {
//                             if ( $(e.target.helpName)) {
//                                 let helpName = $(e.target.helpName);
//                                 self.openHelpInfo(element.helpName, self);
//                             }
//                             event.stopPropagation();
//                             event.preventDefault();
//                         }
//                 }
//             }
//         });
//         this.waitForUserData = () => {
//             if (typeof (this.dataService.getUser()) == 'object' || this.dataService.getUser() === null) {
//                 //variable exists, do what you want
//                 this.userData = this.dataService.getUser() ? this.dataService.getUser().getUserData() : null;
//                 this.vari = this.dataService.returnLanguage();

//                 if (!this.vari) {
//                     this.initLanguage($timeout);
//                 }
//                 if (!this.userData) {
//                     return;
//                 }
//                 this.userData.listOfDashboardQueries = this.normalizeSQMDashboardQueries(this.userData.sqmdashboardQueries);
//                 this.allowDashboardConfig = (this.userData.consolidatedSecurityGroup.allowDashboardConfig == "T");
//                 this.buHomeScreenAttachSettings.canInsertAttachment = (this.userData.businessUnitObj.attachmentInsert == "T");
//                 this.buHomeScreenAttachSettings.maxAttachmentSize = this.userData.setupObj.maxAttachmentSize;
//                 this.buHomeScreenAttachSettings.allowProprietary = (this.userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
//                 this.buHomeScreenAttachSettings.canShowProprietary = (this.userData.businessUnitObj.proprietaryAttachments == "T");
//                 this.buHomeScreenAttachSettings.businessUnit = this.userData.businessUnit;
//                 this.tabWorkFlow = this.userData.moduleId;
//                 let showSfe = (self.userData.moduleId == self.enums.MODULE_NAME.SFE) && (self.userData.licenseInfo.sfe);

//                 self.isAMEnabled = self.isModuleEnabled('AM');
//                 self.isAPQEnabled = self.isModuleEnabled('APQ');
//                 self.isRSKEnabled = self.isModuleEnabled('RSK');
//                 self.isCAEnabled = self.isModuleEnabled('CA');
//                 self.isCHEnabled = self.isModuleEnabled('CH');
//                 self.isDMEnabled = self.isModuleEnabled('DM');
//                 self.isFMEEnabled = self.isModuleEnabled('FME');
//                 self.isGTEnabled = self.isModuleEnabled('GT');
//                 self.isIPEnabled = self.isModuleEnabled('IP');
//                 self.isNCEnabled = self.isModuleEnabled('NC');
//                 self.isRIEnabled = self.isModuleEnabled('RI');
//                 self.isRSKEnabled = self.isModuleEnabled('RSK');
//                 self.isSNEnabled = self.isModuleEnabled('SN');
//                 self.isSPCEnabled = self.isModuleEnabled('SPC');
//                 self.isTCMEnabled = self.isModuleEnabled('TCM');
//                 self.isTMEnabled = self.isModuleEnabled('TM');
//                 self.isCMEnabled = self.isModuleEnabled('CM');

//                 let li = this.userData.licenseInfo;
//                 if ( !li.licenseType || li.licenseType.toUpperCase() != "PRODUCTION") {
//                     this.setMegaColor(this.userData.setupObj.nonProdMegaColor);
//                 }

//                 // console.log("self.vari.length ==> " + self.vari.length);
//                 // console.log("self.vari.toString ==> " + self.vari[0].toString());
//                 //  console.log("self.vari[0].ENVIRONMENT ==> " + self.vari[0].ENVIRONMENT);
//                 // if (!showSfe) {
//                 //     setTimeout(function () {
//                 //         $("#sfeMenu").remove();
//                 //     }, 1000);
//                 // }
//                 let hideNC = ((showSfe) || !this.userData.licenseInfo.nc);
//                 if (hideNC) {
//                     setTimeout(function () {
//                         $("#ncMenu").remove();
//                     }, 1000);
//                 }
//                 this.userData.gtData = {
//                     "gtype":       "TP",
//                     "stockRoom":   "TP",
//                     "gtAccessMap": null,
//                     "gtPwadmin":   null
//                 };
//                 this.getUserFavorites();
//                 if (this.vari) {
//                     this.updateAssetTypeStockRoom();
//                 }
//                 $scope.$apply();
//             } else {
//                 //If userData does not returned from the server try again
//                 setTimeout(this.waitForUserData, 1000);
//             }
//         };
//         this.waitForUserData();

//         $scope.$on('BUSINESS_UNIT_CHANGED', function (event, arg) {
//             self.userData = self.dataService.getUser().getUserData();
//             self.disableGT = true;
//             self.loadGtAllAccessItem = true;
//             self.getUserFavorites();
//             self.updateAssetTypeStockRoom();
//         });

//         $scope.$on('LANGUAGE_READY', function (event, arg) {
//             self.disableGT = true;
//             self.loadGtAllAccessItem = true;
//             if (self.dataService.getUser()) {
//                 self.getUserFavorites();
//                 self.updateAssetTypeStockRoom();
//             }
//         });

//         $scope.$on('UPDATE_LANG', function (event, arg) {
//             self.getUserFavorites();
//         });

//         $scope.$on('$stateChangeSuccess', function (event, toState, toParams, fromState, fromParams) {
//             //assign the "from" parameter to something
//             console.log('toState ' + toState);
//             self.checkMotd(toState, fromState);
//             self.modifyOpenItemsArray(toState);
//         });

//         $scope.$on('CHANGE_BUSINESS_UNIT_TO', function (event, data) {
//             self.newBUSubmit(data.toBusinessUnit, data.navigateToState, data.navigateWithStateParams);
//         });

//         $scope.$on('$stateChangeStart', (event, toState, toParams, fromState, fromParams) => {
//             console.log("STATECHANGE", fromState.name, toState.name);
//             $log.info("CAPTURED StateChange.");
//             self.leavingState = fromState.name;
//             self.goingToState = toState.name;
//             self.goingToStateParams = toParams;
//             self.buChanged = true;
//             var api = fromState.name !== "" ? "" : "login";
//             this.dataService.updateLoggedInUsers(api);
//             this.cleanup("stateChange", event);
//         });

//         Layout.init();

//         this.modalShowBsHandler = function () {
//             $(this).find('.modal-body').css({
//                 'max-height': '100%'
//             });
//         };

//         this.mutationObserver = new MutationObserver((mutations) => {
//             for (let mutation of mutations) {
//                 if (mutation.type == 'childList') {
//                     for (let node of mutation.addedNodes) {
//                         if ($(node).hasClass('modal-content')) {
//                             console.log('resizable!');
//                             $('.modal-content').resizable({});
//                         }
//                         if ($(node).hasClass('modal-dialog')) {
//                             console.log('draggable!');
//                             $('.modal-dialog').draggable();
//                         }
//                         if ($(node).hasClass('modal') || $(node).hasClass('modal2') || $(node).hasClass('modal3')) {
//                             console.log('+show.bs.modal!');
//                             $('.modal-content').resizable({});
//                             $('.modal-dialog').draggable();
//                             $(node).on('show.bs.modal', this.modalShowBsHandler);
//                         }
//                     }
//                     for (let node of mutation.removedNodes) {
//                         if ($(node).hasClass('modal') || $(node).hasClass('modal2') || $(node).hasClass('modal3')) {
//                             console.log('-show.bs.modal!');
//                             $(node).unbind('show.bs.modal', this.modalShowBsHandler);
//                         }
//                     }
//                 } else if (mutation.type == 'attributes' && mutation.attributeName == 'class') {
//                     let target = $(mutation.target);
//                     if (target.hasClass('invalid-number-format') || target.hasClass('invalid-number-range')) {
//                         if (target.hasClass('invalid-number-format')) {
//                             this.warningMessage = this.vari[0].INVALID_NUMERIC_FORMAT;
//                         } else {
//                             if (target.attr('min') !== undefined && target.attr('min') !== null && target.attr('min') !== '') {
//                                 if (target.attr('max') !== undefined && target.attr('max') !== null && target.attr('max') !== '') {
//                                     this.warningMessage = this.vari[0].INVALID_NUMERIC_RANGE_MIN_MAX.replace('%1%', target.attr('min')).replace('%2%', target.attr('max'));
//                                 } else {
//                                     this.warningMessage = this.vari[0].INVALID_NUMERIC_RANGE_MIN.replace('%1%', target.attr('min'));
//                                 }
//                             } else if (target.attr('max') !== undefined && target.attr('max') !== null && target.attr('max') !== '') {
//                                 this.warningMessage = this.vari[0].INVALID_NUMERIC_RANGE_MAX.replace('%1%', target.attr('max'));
//                             } else {
//                                 this.warningMessage = this.vari[0].INVALID_NUMERIC_RANGE;
//                             }
//                         }
//                         angular.element("#warningMessageNumberValidation").modal("show");
//                         target.removeClass('invalid-number-format');
//                         target.removeClass('invalid-number-range');
//                         this.handleNumberValidation = () => {
//                             setTimeout(() => {
//                                 target.focus();
//                             }, 0);
//                         };

//                         $scope.$apply();
//                     }
//                 }
//             }
//         });

//         // this.mutationObserver = new MutationObserver((mutations) => {
//         //     for (let mutation of mutations) {
//         //         if (mutation.type == 'attributes' && mutation.attributeName == 'class') {
//         //             let target = $(mutation.target);
//         //             if (target.hasClass('invalid-number-format') || target.hasClass('invalid-number-range')) {
//         //                 if (target.hasClass('invalid-number-format')) {
//         //                     this.warningMessage = this.vari[0].INVALID_NUMERIC_FORMAT;
//         //                 } else {
//         //                     if (target.attr('min') !== undefined && target.attr('min') !== null && target.attr('min') !== '') {
//         //                         if (target.attr('max') !== undefined && target.attr('max') !== null && target.attr('max') !== '') {
//         //                             this.warningMessage = this.vari[0].INVALID_NUMERIC_RANGE_MIN_MAX.replace('%1%', target.attr('min')).replace('%2%', target.attr('max'));
//         //                         } else {
//         //                             this.warningMessage = this.vari[0].INVALID_NUMERIC_RANGE_MIN.replace('%1%', target.attr('min'));
//         //                         }
//         //                     } else if (target.attr('max') !== undefined && target.attr('max') !== null && target.attr('max') !== '') {
//         //                         this.warningMessage = this.vari[0].INVALID_NUMERIC_RANGE_MAX.replace('%1%', target.attr('max'));
//         //                     } else {
//         //                         this.warningMessage = this.vari[0].INVALID_NUMERIC_RANGE;
//         //                     }
//         //                 }
//         //                 angular.element("#warningMessageNumberValidation").modal("show");
//         //                 target.removeClass('invalid-number-format');
//         //                 target.removeClass('invalid-number-range');
//         //                 this.handleNumberValidation = () => {
//         //                     setTimeout(() => {
//         //                         target.focus();
//         //                     }, 0);
//         //                 };

//         //                 $scope.$apply();
//         //             }
//         //         }
//         //     }
//         // });

//         $scope.$on('$destroy', () => {
//             this.mutationObserver.disconnect();
//         });

//         this.mutationObserver.observe(document.documentElement || document.body, {
//             // "childList":             true,
//             "childList":             false,
//             "attributes":            true,
//             "characterData":         false,
//             "subtree":               true,
//             "attributeFilter":       [ 'class' ],
//             "attributeOldValue":     false,
//             "characterDataOldValue": false
//         });

//         this.dropdownSettings = {
//             "scrollableHeight": '300px',
//             "scrollable":       true,
//             "enableSearch":     true,
//             "displayProp":      'language',
//             "idProp":           'langLocale'
//         };

//         this.normalizeSQMDashboardQueries = (sqmdashboardQueries) => {
//             var dashboardQueries = [];
//             try {
//                 if (sqmdashboardQueries && sqmdashboardQueries.length) {
//                     dashboardQueries = sqmdashboardQueries.map(item => {
//                         return JSON.parse(item.queryDetails);
//                     });
//                 }
//             } catch (e) {
//                 // do nothing.. this is added because JSON.parse() can throw exception if the data is inappropriate
//             }
//             return dashboardQueries;
//         };

//         $(document).on('FORCE_PASSWORD_CHANGE', () => {
//             this.frcPasswordChange = true;
//             this.cleanData();
//         });
//         $(document).on('DISABLE_TABS', () => {
//             this.hasSelectedSerials = true;
//             this.hasSerials = false;
//             $('#woStatus,#tc,#nonconformance,#ipInspection').removeClass('disabled');
//         });
//         $(document).on('SELECTSERIAL', () => {
//             // $('#selectSerials').modal('show');
//             this.currentPage = 0;
//             this.enableAutoSelected = true;
//             this.allSelected = false;
//             this.hasOnlyOneSerials = false;
//             this.openSelectSerials();
//         });
//         $(document).on('WARN_USER', () => {
//             // this.hasSerials = true;
//             $('#warnEmptySerials').modal('show');
//         });
//         //Available to Admin only
//         this.enableLanguage = () => {
//             this.allLanguages = [];
//             this.selectedLanguages = [];
//             this.dataService.getLanguageListFromServer().then(result => {
//                 for (var i = 0; i < result.data.langList.length; i++) {
//                     let language = {
//                         "language":   result.data.langList[i].language,
//                         "langLocale": result.data.langList[i].langLocale
//                     };
//                     this.allLanguages.push(language);
//                     if (result.data.langList[i].isEnabled) {
//                         this.selectedLanguages.push(this.allLanguages[i]);
//                     }
//                 }
//                 angular.element("#enableLanguage").modal("show");
//             });
//         };

//         //Available to Admin only
//         this.saveEnabledLanguages = () => {
//             let requestDTO = {
//                 "loginId":  this.userData.loginId,
//                 "language": JSON.stringify(this.selectedLanguages)
//             };
//             console.log(requestDTO);
//             if (this.selectedLanguages.length > 0) {
//                 this.dataService.enableLanguages(requestDTO).then(result => {
//                     console.log(result.data);
//                     angular.element("#enableLanguage").modal("hide");
//                 });
//             }
//         };

//         //Available to all users
//         this.changeLANG = () => {
//             this.languageArray = [];
//             this.languageCodeArray = [];
//             this.selectedLang = "";
//             this.dataService.getEnabledLanguages(this.userData.loginId).then(result => {
//                 console.log(result.data);
//                 this.languageListResponseDTO = result.data.langList;
//                 for (var i = 0; i < result.data.langList.length; i++) {
//                     this.languageArray.push(result.data.langList[i].language);
//                     this.languageCodeArray.push(result.data.langList[i].langLocale);
//                     if (result.data.langList[i].isEnabled == true) {
//                         this.selectedLang = result.data.langList[i].language;
//                     }
//                 }
//                 this.languages = this.languageArray;
//                 console.log(this.selectedLang);
//                 angular.element("#selectLang").modal("show");
//             });
//         };

//         //Available to all users
//         this.submitLANG = () => {
//             if (!(typeof (this.selectedLang) == undefined)) {
//                 let languageLocaleCodeIndex = this.languageArray.indexOf(this.selectedLang);
//                 this.languageLocaleCode = this.languageListResponseDTO[languageLocaleCodeIndex].langLocale;
//                 this.ext = this.languageLocaleCode;
//                 let languageObj = {
//                     "language": this.languageLocaleCode
//                 };
//                 console.log("languageObj", languageObj);
//                 this.dataService.getLanguage(languageObj).then(result => {
//                     console.log(result.data[0].LANGUAGE_SELECTED);
//                     if (result.data[0].LANGUAGE_SELECTED == "English") {
//                         this.languageLocaleCode = "en_US";
//                     }
//                     this.dataService.setLanguage(result.data);
//                     this.dataService.updateLanguagePreferanceToDB(this.languageLocaleCode);
//                     this.vari = this.dataService.returnLanguage();
//                     angular.element("#selectLang").modal("hide");
//                     super.updateLang();
//                 });
//             }
//         };

//         this.cancelEnabledLanguages = () => {
//             angular.element("#enableLanguage").modal("hide");
//         };

//         this.cancelLANG = () => {
//             angular.element("#selectLang").modal("hide");
//         };

//         this.newBUSubmit = (toBusinessUnit, navigateToState, navigateWithStateParams) => {
//             this.newBU = toBusinessUnit ? toBusinessUnit : this.newBU;
//             if (this.newBU !== this.userData.businessUnit) {
//                 let buObj = {
//                     "businessUnit": this.newBU,
//                     "samlUser":     this.userData.samlUser
//                 };
//                 this.dataService.deleteLoggedInUsers(this.userData.loginId, this.userData.businessUnit);
//                 this.dataService.getUserFromServerWhenChangeBusinessUnit(buObj).then(result => {
//                     console.log("NEW User Data", result.data);
//                     if (result.data.message) {
//                         angular.element("#selectBU").modal("hide");
//                         angular.element("#buChangeFailed").modal("hide");
//                     } else {
//                         this.dataService.getUser().setUserData(result.data);
//                         console.log("NEW Dataservice user Data", this.dataService.getUser().getUserData());
//                         this.openedModules = [];
//                         this.userData = this.dataService.getUser().getUserData();
//                         super.updateUserData(this.newBU);
//                         angular.element("#selectBU").modal("hide");
//                         this.$scope.$parent.$broadcast("USER_DATA_CHANGED_DUE_TO_BU_CHANGE");
//                         // document.getElementById("defaultBUBtn").disabled = true;
//                         document.getElementById("submitBU").disabled = true;
//                         this.openItemsArray = [];
//                         self.disableGT = true;
//                         self.loadGtAllAccessItem = true;
//                         // self.getUserFavorites();
//                         self.updateAssetTypeStockRoom();
//                         let isSamlUser =  this.userData.samlUser;
//                         $log.info("isSAMLAuthentication :", isSamlUser);
//                         $log.info("UserData Values1", this.userData);
//                         this.dataService.updateLoggedInUsers("ServiceCall", true);

//                         if (isSamlUser) {
//                             window.localStorage.setItem('ssoapproverlogin', true);
//                             //update last login date for sso user
//                             this.dataService.loginSuccess(this.userData.loginId, this.userData.businessUnit);
//                         } else {
//                             window.localStorage.removeItem('ssoapproverlogin');
//                             window.localStorage.removeItem('moduleSn');
//                             window.localStorage.removeItem('ncType');
//                             window.localStorage.removeItem('businessUnit');
//                             window.localStorage.removeItem('groupId');
//                             window.localStorage.removeItem('responsibleForAppr');
//                             window.localStorage.removeItem('ncApprPk');
//                             window.localStorage.removeItem('asmntOrder');
//                             window.localStorage.removeItem('revision');
//                             window.localStorage.removeItem('markNoNaAppr');
//                             window.localStorage.removeItem('apprGroup');
//                             window.localStorage.removeItem('dmApprPk');
//                             window.localStorage.removeItem('docRev');
//                             window.localStorage.removeItem('approvedBy');
//                             window.localStorage.removeItem('presp');
//                             window.localStorage.removeItem('asmntOrder');
//                             window.localStorage.removeItem('approvalStatus');
//                             window.localStorage.removeItem('isNew');
//                             window.localStorage.removeItem('groupId');
//                             window.localStorage.removeItem('caType');
//                             window.localStorage.removeItem('caWhoResp');
//                             window.localStorage.removeItem('caApprPk');
//                             window.localStorage.removeItem('isInsert');
//                             window.localStorage.removeItem('chsn');
//                             window.localStorage.removeItem('chType');
//                             window.localStorage.removeItem('chWhoResp');
//                             window.localStorage.removeItem('chApprPk');
//                             window.localStorage.removeItem('password');
//                             window.localStorage.removeItem('newpassword');
//                             window.localStorage.removeItem('confirmpassword');
//                             window.localStorage.removeItem('chgPwNextLogin');
//                             window.localStorage.removeItem('loginIdToChangePassword');
//                             window.localStorage.removeItem('loginIdModify');
//                             window.localStorage.removeItem('ncNumber');
//                             window.localStorage.removeItem('siteCode');
//                             window.localStorage.removeItem('supplierNumber');
//                             window.localStorage.removeItem('securityGroups');
//                             window.localStorage.removeItem('modLinkFrom');
//                             window.localStorage.removeItem('modLinkPk');
//                             window.localStorage.removeItem('supervisorLoginId');
//                             window.localStorage.removeItem('validateSuperviseOverride');
//                             window.localStorage.removeItem('overConsumptionAuthorizationFromTransactionModal');
//                             window.localStorage.removeItem('overConsumptionWarningDetail');
//                             window.localStorage.removeItem('inventoryItemNumbersTransactionIn');
//                             window.localStorage.removeItem('whoApproved');
//                             window.localStorage.removeItem('inventoryItemNumbersTransactionOut');
//                             window.localStorage.removeItem('inventoryItemNumberSfeMatAlloc');
//                             window.localStorage.removeItem('inventoryItemNumberTcmMatAlloc');
//                             window.localStorage.removeItem('inventoryOverrideTransactionInItemNumbers');
//                             window.localStorage.removeItem('inventoryOverrideTcmMatAllocItemNumbers');
//                         }
//                         let menuItem = lodash.get(navigateWithStateParams, 'data.params.menuAccessMap');
//                         let menuAccessMap = lodash.get(this.userData, 'menuAccessMap');
//                         if (navigateToState && this.checkNavigatePermissionToState(menuAccessMap, menuItem)) {
//                             this.$state.go(navigateToState, navigateWithStateParams);
//                         } else {
//                             let workFlowTab = this.userData.moduleId;
//                             let sfeLoadUrl = null;
//                             if ( workFlowTab == this.enums.MODULE_NAME.SFE ) {
//                                 sfeLoadUrl = this.getSFELoadURL();
//                             }
//                             this.navigateToModuleWhileLogInOrChangeBU(workFlowTab, sfeLoadUrl);
//                         }
//                     }
//                 });
//                 $('#txtWorkOrderHeader,#txtPartNumberHeader,#txtOrderQtyHeader,#txtOperationHeader,#txtStepHeader,#txtSubStepHeader,#txtworkOrder').val("");
//                 $('#dashboard').addClass('active');
//                 $('#woStatus,#tc,#nonconformance,#ipInspection').removeClass('active');
//             }
//         };

//         this.initiateChangeBU = () => {
//             if (this.userData.menuAccessMap.SFEfrmSfeProcess822 && (this.userData.moduleId == this.enums.MODULE_NAME.SFE)) {
//                 this.sfePreventCheckFrom = "changeBu";
//                 this.checkForSfeClockOnPrevention();
//             } else {
//                 this.changeBU();
//             }
//         };

//         this.changeBU = () => {
//             self.updateBU(self.userData.businessUnit);
//             var gridConfig = new GridController().getGridDefaultConfig();
//             var customGridConfig = {
//                 "dataSource": {
//                     "store": {
//                         "type": "array",
//                         "key":  "businessUnit",
//                         "data": []
//                     }
//                 },
//                 "columnAutoWidth": false,
//                 "height":          450,
//                 "headerFilter":    { "visible": false },
//                 "wordWrapEnabled": false,
//                 "onRowClick":      (info) => {
//                     if (info.isSelected) {
//                         if (gridDoubleClick(info)) {
//                             self.newBUSubmit();
//                         } else {
//                             self.updateBU(info.data.businessUnit);
//                             let detailGrids = $("#gridContainerBU").find(".internal-grid");
//                             for (let i = 0; i < detailGrids.length; i++) {
//                                 let grid = $(detailGrids[i]).dxDataGrid('instance');
//                                 grid.clearSelection();
//                             }
//                             console.log("CliCKED");
//                         }
//                     }
//                 },
//                 /*"onInitialized": function (e) {
//                     var parentKey = options.key;
//                     var parentGrid = options.component;
//                     if (parentGrid.isRowSelected(parentKey)) {
//                         e.component.selectAll();
//                     }
//                 },*/
//                 "columns": [ {
//                     "dataField": "businessUnit",
//                     "caption":   "Business Unit"
//                 },
//                 {
//                     "dataField": "parentBu",
//                     "caption":   "Parent Business Unit"
//                 },
//                 {
//                     "dataField": "businessUnitDesc",
//                     "caption":   "Business Unit Description"
//                 },
//                 {
//                     "dataField": "buIsMasterBu",
//                     "caption":   "Master Business Unit?"
//                 },
//                 {
//                     "dataField": "defaultBU",
//                     "caption":   "Default BU ?"
//                 }
//                 ],
//                 "onContentReady": (e) => {
//                     $log.info("onContentReady up: ", e);
//                     e.component.selectRows(self.userData.businessUnit);
//                 },
//                 "masterDetail": {
//                     "enabled":  true,
//                     "template": function (container, options) {
//                         var ChildData = options.data;

//                         container.addClass("internal-grid-container");

//                         $("<div>")
//                             .addClass("internal-grid")
//                             .dxDataGrid({
//                                 "allowColumnReordering": true,
//                                 //allowColumnResizing: true,
//                                 "headerFilter":          {
//                                     "visible": false
//                                 },
//                                 "rowAlternationEnabled": true,
//                                 "selection":             {
//                                     "mode": 'single'
//                                 },
//                                 "wordWrapEnabled": false,
//                                 "columnAutoWidth": true,
//                                 "onRowClick":      (info) => {
//                                     if (gridDoubleClick(info)) {
//                                         self.newBUSubmit();
//                                     } else {
//                                         self.updateBU(info.data.childBU);
//                                         console.log(" CHILD CliCKED");
//                                         // this.isSelectedBU = true;
//                                         $("#gridContainerBU").dxDataGrid('instance').clearSelection();
//                                         info.jQueryEvent.stopPropagation();
//                                     }
//                                 },
//                                 "onInitialized": (e) => {
//                                     $log.info("onInitialized in: ", e);
//                                     e.component.selectRows(self.userData.businessUnit, false);
//                                 },
//                                 "columns": [ {
//                                     "dataField": "childBU",
//                                     "caption":   "Business Unit"
//                                 },
//                                 {
//                                     "dataField": "parentBu",
//                                     "caption":   "Parent Business Unit"
//                                 },
//                                 {
//                                     "dataField": "businessUnitDesc",
//                                     "caption":   "Business Unit Description"
//                                 },
//                                 {
//                                     "dataField": "buIsMasterBu",
//                                     "caption":   "Master Business Unit?"
//                                 },
//                                 {
//                                     "dataField": "defaultBU",
//                                     "caption":   "Default BU?"
//                                 }
//                                 ],
//                                 "dataSource": {
//                                     "store": {
//                                         "type": "array",
//                                         "key":  "childBU",
//                                         "data": ChildData.childBU
//                                     }
//                                 }
//                             }).appendTo(container);
//                     }
//                 }
//             };
//             this.myConfig = angular.merge({}, gridConfig, customGridConfig);
//             $("#gridContainerBU").dxDataGrid(this.myConfig);

//             this.dataService.getBUList({ "loginId": this.dataService.getUser().getUserData().loginId }).then(result => {
//                 let resultData = [];
//                 console.log("Mbu Cbu List ", result);
//                 if (result.data.masterBUList && result.data.masterBUList.length > 0) {
//                     let userObject = self.dataService.getUser().getUserData();
//                     let defaultBU = userObject.defaultBU;
//                     let currentBU = userObject.businessUnit;
//                     resultData = result.data.masterBUList;

//                     // for(var i=0;i<temp.length;i++){
//                     //     if(temp[i].businessUnit == temp[i].parentBu || temp[i].parentBu == null || temp[i].parentBu == ""){
//                     //         resultData.push(temp[i]);
//                     //     }
//                     // }

//                     for (var i = 0; i < resultData.length; i++) {
//                         if (resultData[i].businessUnit == defaultBU/* DEFAULT BU*/) {
//                             // console.log(resultData[i].businessUnit);
//                             resultData[i].defaultBU = "Yes";
//                         }
//                         for (var j = 0; resultData[i].childBU && j < resultData[i].childBU.length; j++) {
//                             if (resultData[i].childBU[j].childBU == defaultBU) {
//                                 resultData[i].childBU[j].defaultBU = "Yes";
//                             }
//                             if (resultData[i].childBU[j].childBU == currentBU) {
//                                 $("#gridContainerBU").dxDataGrid('instance').expandRow(resultData[i].businessUnit);
//                             }
//                         }
//                     }
//                 } else {
//                     resultData = [];
//                 }
//                 // console.log("GOT BULIST",resultData);
//                 $("#gridContainerBU").dxDataGrid({
//                     "dataSource": {
//                         "store": {
//                             "data": resultData
//                         }
//                     }
//                 });
//                 angular.element("#selectBU").modal('show');
//             });
//         };

//         this.userPreference = () => {
//             let params = {
//                 "loginId": this.userData.loginId,
//             };
//             $log.info("Get User Preference obj:", params);
//             this.dataService.getUserPref(params).then(result => {
//                 if (result.data.message) {
//                     this.warningMessage = result.data.message;
//                     angular.element('#warningMess').modal('show');
//                 } else if (result.data.ldata) {
//                     let userPrefdata = JSON.parse(result.data.ldata);
//                     this.ShowDashboard = userPrefdata.ShowDashboard;
//                     this.ClockOffCompletingSFEOP = userPrefdata.ClockOffCompletingSFEOP;
//                     this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
//                     this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
//                     this.defaultOperationCode = userPrefdata.defaultOperationCode;
//                 } else {
//                     this.ShowDashboard = true;
//                     this.ClockOffCompletingSFEOP = false;
//                     this.enableDefaultOperationCodeForNewTC = false;
//                     this.promptWhenSNAssignTCCreateIsInited = false;
//                     this.defaultOperationCode = '';
//                 }
//             });
//             angular.element("#userPref").modal('show');
//         };

//         /** Save user preferences configuration into the database */
//         this.saveUserPreference = () => {
//             let userPref = {
//                 "ShowDashboard":                      this.ShowDashboard,
//                 "ClockOffCompletingSFEOP":            this.ClockOffCompletingSFEOP,
//                 "enableDefaultOperationCodeForNewTC": this.enableDefaultOperationCodeForNewTC,
//                 "promptWhenSNAssignTCCreateIsInited": this.promptWhenSNAssignTCCreateIsInited,
//                 "defaultOperationCode":               this.defaultOperationCode
//             };
//             let userPreference = angular.toJson(userPref); //Angular toJson strips out any $$ properties.

//             let params = {
//                 "loginId": this.userData.loginId,
//                 "lData":   userPreference
//             };
//             $log.info("User Preference save obj:", params);
//             this.dataService.saveUserPref(params).then(result => {
//                 if (result.message) {
//                     this.warningMessage = result.message;
//                     angular.element('#warningMess').modal('show');
//                 }
//             });
//         };

//         this.cancelBUModal = () => {
//             this.newBU = "";
//             // document.getElementById("defaultBUBtn").disabled = true;
//             document.getElementById("submitBU").disabled = true;
//         };

//         this.setDefaultBU = () => {
//             let loginId = this.dataService.getUser().getUserData().loginId;
//             let defaultBU = this.newBU;
//             console.log("SET DEFAULTdata", defaultBU);
//             let obj = {
//                 "loginId":   loginId,
//                 "defaultBU": defaultBU
//             };
//             this.dataService.setDefaultBusinessUnit(obj).then(result => {
//                 console.log("SET DEFAULT", result.data);
//                 if (result.data.message == "Success") {
//                     self.dataService.getUser().getUserData().defaultBU = defaultBU;
//                     console.log(self.dataService.getUser().getUserData());
//                     angular.element("#selectBU").modal("hide");
//                     // document.getElementById("defaultBUBtn").disabled = true;
//                     document.getElementById("submitBU").disabled = true;
//                     angular.element('#successDefaultBU').modal('show');
//                 }
//             });
//         };

//         this.getWorkOrderList = () => {
//             let woNumber = {
//                 "workOrder":        this.workOrderData ? this.workOrderData.toUpperCase() : this.workOrderData,
//                 "partNumber":       "",
//                 "workCenter":       "",
//                 "currentOperation": "",
//                 "lastOperation":    "",
//                 "dateReleased":     "",
//                 "factoryCode":      "",
//                 "warehouse":        "",
//                 "warehouser":       "",
//                 "serialNumber":     "",
//                 "workOrderStatus":  "",
//                 "projectAccess":    this.dataService.getUser().getUserData().projectAccess,
//                 "activateProjAccs": this.dataService.getUser().getUserData().businessUnitObj.activateProjAccs,
//                 "sigNumOfPrjCh":    this.dataService.getUser().getUserData().businessUnitObj.sigNumOfPrjCh,
//                 "inclNullProjects": this.dataService.getUser().getUserData().businessUnitObj.inclNullProjects,
//                 "loginId":          this.dataService.getUser().getUserData().loginId
//             };
//             console.log(woNumber);
//             this.dataService.dashboardGet(woNumber).then(data => {
//                 if (data.data.messageType == "INFO" && data.data.message == "So many records") {
//                     angular.element('#warnWorkOrderRecords').modal('show');
//                 } else {
//                     if (data.data.workListResults.length <= 0) {
//                         $("#txtworkOrder").css("border-color", "red");
//                     } else {
//                         self.dataService.setMRU('workorder', woNumber.workOrder);
//                         $("#txtworkOrder").css("border-color", "rgb(102,175,233)");
//                         this.MRUData = self.dataService.getMRU().workorder;

//                         REST.get(this).setMRUToDb().then(mruData1 => {
//                             let asd = mruData1.data;
//                         });
//                     }
//                     $('#woStatus,#tc,#nonconformance,#ipInspection').addClass('disabled');
//                     this.hasSelectedSerials = false;
//                     this.$state.go("app.dashboard");
//                     // this.$state.go('app.dashboard',{}, { reload: 'app.dashboard' });
//                     // super.changes(data.data.workListResults);
//                     this.hasSerials = false;
//                     $element.trigger('LOAD_DASHBOARD', [ data.data.workListResults ]);
//                     console.log("DATA FROM APP...............", data.data.workListResults);
//                 }
//             });
//         };

//         this.successOK = () => {
//             angular.element('#successUpdate').modal('hide');
//             angular.element('#changePassword').modal('hide');
//         };

//         this.successOKDefaultBU = () => {
//             angular.element("#selectBU").modal("hide");
//             angular.element('#successDefaultBU').modal('hide');
//         };

//         this.warningYes = () => {
//             this.hasSelectedSerials = true;
//             $('#woStatus,#tc,#nonconformance,#ipInspection').removeClass('disabled');
//             angular.element('#warnEmptySerials').modal('hide');
//             dataService.getUser().getUserData().serials = [];
//             this.$state.go('app.wostatus');
//         };

//         this.warningNo = () => {
//             angular.element('#warnEmptySerials').modal('hide');
//         };

//         this.cleanData = () => {
//             angular.element('#successUpdate').modal('hide');
//             angular.element('#changePassword').modal('hide');
//             this.loginId = this.userData.loginId;
//             angular.element('#changePassword').modal('show');
//         };

//         this.cancelPSW = () => {
//             this.loginId = "";
//             this.password = "";
//             this.newpassword = "";
//             this.confirmpassword = "";
//             this.error = "";
//             angular.element('#changePassword').modal('hide');
//         };

//         this.changePSW = () => {
//             console.log("changePSW");
//             let userInfo = {
//                 "loginId":         this.userData.loginId, //this.loginId,
//                 "password":        this.password,
//                 "newpassword":     this.newpassword,
//                 "confirmpassword": this.confirmpassword
//             };
//             console.log(userInfo);

//             this.dataService.changePassword(userInfo).then(result => {
//                 let message = result.data.message;
//                 console.log(message);
//                 if (message == "SUCCESS") {
//                     self.frcPasswordChange = false;
//                     angular.element('#changePassword').modal('hide');
//                     angular.element('#successUpdate').modal('show');
//                     self.loginId = "";
//                     self.password = "";
//                     self.newpassword = "";
//                     self.confirmpassword = "";
//                 } else {
//                     let messageMap = self.vari[0];
//                     if (message) {
//                         self.error = messageMap[message];
//                     }
//                     angular.element('#changePassword').modal('hide');
//                     angular.element('#pwChangeFailed').modal('show');
//                 }
//             });
//         };

//         this.openSelectSerials = () => {
//             // this.openSelectSerialNumbers();
//             console.log("select serials cliked");

//             this.selectedSerialNumbers = dataService.getUser().getUserData().workOrderSerials;

//             if (typeof dataService.getUser().getUserData().selectedSerialNums == "undefined") {
//                 this.serialNumberList = lodash.map(this.selectedSerialNumbers, function (serialNumber) {
//                     return { "SerialNumber": serialNumber, "Selected": false };
//                 });
//             } else {
//                 this.serialNumberList = dataService.getUser().getUserData().selectedSerialNums;
//             }
//             if (this.isAllSelectedButton == false && this.enableAutoSelected == true) {
//                 this.allSelected = false;
//                 this.onclickAllSerialNumbersSN();
//                 this.isAllSelectedButton = true;
//             }
//             this.numberOfPagesSN = Math.ceil(this.serialNumberList.length / this.pageSize);
//             this.tempSelectedSerialNums = JSON.parse(JSON.stringify(this.serialNumberList));
//             if (this.selectedSerialNumbers.length > 0) {
//                 this.hasSerials = true;
//             } else {
//                 this.hasSerials = false;
//                 this.hasSelectedSerials = false;
//             }
//             this.vari = REST.get(this).returnLanguage();
//             console.log("serialNumbers :" + this.selectedSerialNumbers);
//             angular.element('#successUpdatePWD').modal('hide');
//             angular.element('#changePassword').modal('hide');

//             if (this.hasOnlyOneSerials == false && this.selectedSerialNumbers && angular.isArray(this.selectedSerialNumbers) && this.selectedSerialNumbers.length == 1) {
//                 // this.onclickAllSerialNumbersSN();
//                 // angular.element('#selectSerials').modal('hide');
//                 this.clickSubmitSN();
//                 this.hasOnlyOneSerials = true;
//             } else {
//                 angular.element('#selectSerials').modal('show');
//             }
//         };
//         this.onclickAllSerialNumbersSN = () => {
//             $log.info('Select All Numbers Onclick');
//             var toggle = !this.allSelected;
//             this.allSelected = toggle;
//             this.allowSubmit = toggle;
//             this.serialNumberList.forEach(function (element) {
//                 element.Selected = toggle;
//             }, this);
//         };
//         this.clickCancelSN = () => {
//             dataService.getUser().getUserData().selectedSerialNums = this.tempSelectedSerialNums;
//             this.tempSelectedSerialNums = [];
//             $log.info('selectSerials Cancel Onclick');
//             angular.element('#selectSerials').modal('hide');
//             if (this.isAllSelectedButton == true && this.enableAutoSelected == true) {
//                 this.isAllSelectedButton = false;
//             }
//         };
//         this.clickSubmitSN = () => {
//             $log.info('selectSerials Submit Onclick');
//             if (this.allowSubmit) { //mob 4/1/16 #32255: Create NC only if SN selected
//                 if (this.isAllSelectedButton == true && this.enableAutoSelected == true) {
//                     this.isAllSelectedButton = false;
//                 }
//                 this.enableAutoSelected = false;
//                 let selectedSerials = [];
//                 const selectedSerialNumbers = lodash.filter(this.serialNumberList, function (serialNumber) {
//                     return serialNumber.Selected;
//                 });
//                 for (var x in selectedSerialNumbers) {
//                     selectedSerials.push(selectedSerialNumbers[x].SerialNumber);
//                 }
//                 console.log("selectedserial :" + JSON.stringify(this.serialNumberList));
//                 console.log("selectedSerials :" + selectedSerials);
//                 dataService.getUser().getUserData().serials = selectedSerials;
//                 dataService.getUser().getUserData().selectedSerialNums = this.serialNumberList;
//                 this.hasSelectedSerials = true;
//                 $('#woStatus,#tc,#nonconformance,#ipInspection').removeClass('disabled');
//                 this.$state.go('app.wostatus', {}, { "reload": 'app.wostatus' });
//                 angular.element('#selectSerials').modal('hide');
//                 $('#woStatus').addClass('active');
//                 $('#dashboard').removeClass('active');
//             }
//         };
//         this.clickSNSelectedSN = () => {
//             console.log("clickSNSelectedSN invoked");
//             this.allowSubmit = this.serialNumberList.some(element => element.Selected);
//         };
//         //this.workOrderData = this.dataService.returnWorkOrder();

//         // this.setSFS= (isSFS) => {
//         //     console.log("setSFS clicked")
//         //     if(isSFS){
//         //          this.isSFS = true;
//         //     }else{
//         //         this.isSFS = true;
//         //         this.setURL('app.partreplacement');
//         //     }
//         // }
//         // this.loadSFS = () =>{
//         //     this.isSFS = false;
//         //     this.setURL('app.dashboard');
//         // }
//         this.logout = (deleteFiles = true) => {
//             $log.info("app.controller logout");
//             if (this.userData.menuAccessMap.SFEfrmSfeProcess822 && (this.userData.moduleId == this.enums.MODULE_NAME.SFE)) {
//                 this.sfePreventCheckFrom = "logout";
//                 this.checkForSfeClockOnPrevention();
//             } else {
//                 this.actuallyLogout(deleteFiles);
//             }
//         };

//         this.actuallyLogout = (deleteFiles) => {
//             dataService.deleteOnUnload = deleteFiles;
//             if (deleteFiles) {
//                 dataService.deleteFilesFromDirectory().then(() => {
//                     this.$scope.$parent.$broadcast("tip:logout", "logout");
//                     console.log("app.controller logout invoked");
//                 });
//             } else {
//                 this.$scope.$parent.$broadcast("tip:logout", "logout");
//                 console.log("app.controller logout invoked");
//             }
//         };

//         this.extendSession = () => {
//             console.log("extendSession", this);
//             this.sessionTimoutCounter = -1;
//             this.dataService.getCurrentDBTime().then(data => {
//                 if (data.data.message) {
//                     self.warningMessage = data.data.message;
//                     angular.element('#warningMess').modal('show');
//                 }
//             });
//         };

//         this.goHome = () => { //Called from session timeout logout modal dialog.
//             $log.info('Redirect to home.html.');
//             this.cleanup(); //Remove listeners.
//             let link = window.location.href;
//             if (link.includes("/sfe/")) {
//                 window.location.replace("./../sfe/home.html");
//             } else if (link.includes("/views/")) {
//                 window.location.replace("home.html");
//             } else if (this.userData.moduleId == this.enums.MODULE_NAME.SFE) {
//                 window.location.replace("./../sfe/home.html");
//             } else {
//                 window.location.replace("home.html");
//             }
//         };

//         this.openAddChartModal = (data) => {
//             $rootScope.$broadcast('DASHBOARD_MENU_ITEM.OPEN_ADD_CHART_MODAL', data);
//         };
//         // this.BUImage;
//         // dataService.getUser().getUserData().then(result => {
//         //     this.a = result.data;
//         //     this.BUImage = this.a.businessUnitObj.reportHeaderImage;
//         //     alert("app ctrl",this.language);
//         //     console.log(this.BUImage);
//         // });
//         /*
//         //bind the service to the incoming message
//         this.$scope.$root.$on('$messageIncoming', (event, data) => {
//             $log.info('got ', angular.fromJson(data));

//             this.userService.messagePostData = data;

//             if (!this.userService.isValid()) {
//                 $log.info('');
//                 location.url = '#/';
//             }else{
//                 this.activate();
//             }
//         });
//         */
//         //Get TipQaVersion
//     }

//     openHelpInfo(helpId, self_) {
//         //    Syntax:
//         //    FMCOpenHelp( id, skinName, searchQuery, firstPick )
//         //
//         //    id          - Identifier that was created in Flare. This can be either the identifier name or value. The topic and skin
//         //                  that is associated with the id will be used. If no skin is associated with the id, skinName will be used.
//         //                  Alternatively, id may contain a topic path. In this case, the specified topic will be loaded with the skin
//         //                  that is specified in skinName. Specify null to use the help system's default starting topic.
//         //    skinName    - This is a string indicating the name of the skin to use when opening the help system. Specify null to use
//         //                  the default skin or to use the skin that is associated with id. If a skin is associated with id AND a skin
//         //                  is specified in skinName, skinName will take precedence.
//         //    searchQuery - This is a string indicating the search query used when opening the help system. If a search query is specified,
//         //                  the help system will start with the search pane open and the search query executed. Specify null to open
//         //                  the help system without a search query.
//         //    firstPick   - This is a boolean indicating whether to automatically open the topic from the first search result that is
//         //                  returned by the search query (see searchQuery parameter). Use null if no search query was specified.
//         //
//         let timer = setTimeout(function () {
//             FMCOpenHelp( helpId, null, null, null );
//         }, 5000);
//         self_.timer = timer;
//     }

//     updateBU(BU) {
//         this.newBU = BU;
//         console.log("NEW BU", this.newBU);
//         if (this.newBU == this.userData.businessUnit) {
//             // document.getElementById("defaultBUBtn").disabled = true;
//             document.getElementById("submitBU").disabled = true;
//         } else {
//             // document.getElementById("defaultBUBtn").disabled = false;
//             document.getElementById("submitBU").disabled = false;
//         }
//     }

//     activate() {
//         $log.info("Activate");
//     }

//     checkNavigatePermissionToState(menuAccessMap, menuItem) {
//         if (!this.isNullOrEmpty(menuAccessMap) && !this.isNullOrEmpty(menuItem)
//             && menuAccessMap[menuItem] && menuAccessMap[menuItem].accessType !== 'N') {
//             return true;
//         }
//         this.warningMessage = this.vari[0].NO_ACCESS;
//         angular.element('#warningMessageAMIAccess').modal('show');
//         return false;
//     }

//     openAboutModal() {
//         if (this.tipQaVersion && this.tipQaBuildDate) {
//             angular.element("#aboutTipQA").modal("show");
//         } else {
//             this.dataService.getVersionInfo().then(data => {
//                 this.tipQaVersion = data.data.buildNumber;
//                 let li = this.userData.licenseInfo;
//                 if ( !li.licenseType || li.licenseType.toUpperCase() != "PRODUCTION") {
//                     this.tipQaVersion = ''.concat(this.tipQaVersion, '[', data.data.ciBuildNumber, ']');
//                 }
//                 if (data.data.canonicalHostName) {
//                     this.tipQAServerName = data.data.canonicalHostName;
//                 }
//                 this.tipQaBuildDate = data.data.buildDate;
//                 angular.element("#aboutTipQA").modal("show");
//             });
//         }
//     }

//     getSfeUserGuide() {
//         let path = 'sfe/downloadUserGuide';
//         let form = this.constructDownloadForm(path);
//         form.submit();
//         document.body.removeChild(form);
//         return;
//     }

//     getSqmUserGuide() {
//         let path = 'sqm/downloadUserGuide';
//         let form = this.constructDownloadForm(path);
//         form.submit();
//         document.body.removeChild(form);
//         return;
//     }

//     launchNewTab() {
//         window.localStorage.setItem('tabWorkFlow', this.tabWorkFlow);
//         window.localStorage.setItem('isSamlUser', this.userData.samlUser);
//         var url = this.$state.href('app.transfer');
//         window.open(url, '_blank');
//     }

//     updateDocumentTitleDefault() {
//         document.title = "TIPQA";
//         this.$state.go("app.dashboard");
//     }

//     switchApplication(moduleId, confirm) {
//         if (this.userData.moduleId == moduleId && !confirm) {
//             return;
//         }
//         if (!confirm) {
//             this.warningMessage = this.vari[0].DO_YOU_WISH_TO_CHANGE_WORKFLOW;
//             angular.element("#warningMessageWorkflowSwitch").modal("show");
//         } else {
//             if (this.userData.moduleId == 'SFE') {
//                 console.log("Switching to TIPQA");
//                 this.loadUserOnSwitching("TIPQA");
//             } else {
//                 console.log("Switching to TIPSFE");
//                 if (!this.userData.licenseInfo.sfe) {
//                     this.warningMessage = this.vari[0].SHOP_FLOOR_EXECUTION_NOT_CURRENTLY_LICENSED;
//                     angular.element("#warningMessageAMIAccess").modal("show");
//                 } else {
//                     this.loadUserOnSwitching("SFE");
//                 }
//             }
//         }
//     }

//     loadUserOnSwitching(newModuleId) {
//         let self = this;
//         let buObj = {
//             "businessUnit": this.userData.businessUnit,
//             "moduleId":     newModuleId,
//             "samlUser":     this.userData.samlUser
//         };
//         this.dataService.getUserFromServerWhenChangeBusinessUnit(buObj).then(result => {
//             // console.log("NEW User Data", result.data);
//             if (result.data.message) {
//                 // angular.element("#selectBU").modal("hide");
//                 // angular.element("#buChangeFailed").modal("hide");
//             } else {
//                 this.dataService.getUser().setUserData(result.data);
//                 this.openedModules = [];
//                 this.userData = this.dataService.getUser().getUserData();
//                 this.tabWorkFlow = this.userData.moduleId;
//                 this.openItemsArray = [];
//                 if (this.userData.samlUser === true) {
//                     window.localStorage.setItem('ssoapproverlogin', true);
//                 } else {
//                     window.localStorage.removeItem('ssoapproverlogin');
//                     window.localStorage.removeItem('moduleSn');
//                     window.localStorage.removeItem('ncType');
//                     window.localStorage.removeItem('businessUnit');
//                     window.localStorage.removeItem('groupId');
//                     window.localStorage.removeItem('responsibleForAppr');
//                     window.localStorage.removeItem('ncApprPk');
//                     window.localStorage.removeItem('asmntOrder');
//                     window.localStorage.removeItem('revision');
//                     window.localStorage.removeItem('markNoNaAppr');
//                     window.localStorage.removeItem('apprGroup');
//                     window.localStorage.removeItem('dmApprPk');
//                     window.localStorage.removeItem('docRev');
//                     window.localStorage.removeItem('approvedBy');
//                     window.localStorage.removeItem('presp');
//                     window.localStorage.removeItem('asmntOrder');
//                     window.localStorage.removeItem('approvalStatus');
//                     window.localStorage.removeItem('isNew');
//                     window.localStorage.removeItem('groupId');
//                     window.localStorage.removeItem('caType');
//                     window.localStorage.removeItem('caWhoResp');
//                     window.localStorage.removeItem('caApprPk');
//                     window.localStorage.removeItem('isInsert');
//                     window.localStorage.removeItem('chsn');
//                     window.localStorage.removeItem('chType');
//                     window.localStorage.removeItem('chWhoResp');
//                     window.localStorage.removeItem('chApprPk');
//                     window.localStorage.removeItem('password');
//                     window.localStorage.removeItem('newpassword');
//                     window.localStorage.removeItem('confirmpassword');
//                     window.localStorage.removeItem('chgPwNextLogin');
//                     window.localStorage.removeItem('loginIdToChangePassword');
//                     window.localStorage.removeItem('loginIdModify');
//                     window.localStorage.removeItem('ncNumber');
//                     window.localStorage.removeItem('siteCode');
//                     window.localStorage.removeItem('supplierNumber');
//                     window.localStorage.removeItem('securityGroups');
//                     window.localStorage.removeItem('modLinkFrom');
//                     window.localStorage.removeItem('modLinkPk');
//                     window.localStorage.removeItem('supervisorLoginId');
//                     window.localStorage.removeItem('validateSuperviseOverride');
//                     window.localStorage.removeItem('overConsumptionAuthorizationFromTransactionModal');
//                     window.localStorage.removeItem('overConsumptionWarningDetail');
//                     window.localStorage.removeItem('inventoryItemNumbersTransactionIn');
//                     window.localStorage.removeItem('whoApproved');
//                     window.localStorage.removeItem('inventoryItemNumbersTransactionOut');
//                     window.localStorage.removeItem('inventoryItemNumberSfeMatAlloc');
//                     window.localStorage.removeItem('inventoryItemNumberTcmMatAlloc');
//                     window.localStorage.removeItem('inventoryOverrideTransactionInItemNumbers');
//                     window.localStorage.removeItem('inventoryOverrideTcmMatAllocItemNumbers');
//                 }
//                 self.disableGT = true;
//                 self.loadGtAllAccessItem = true;
//                 // self.getUserFavorites();
//                 self.updateAssetTypeStockRoom();
//                 this.$state.go("app.transfer", {}, { "reload": 'app.transfer' });
//             }
//         });
//         $('#txtWorkOrderHeader,#txtPartNumberHeader,#txtOrderQtyHeader,#txtOperationHeader,#txtStepHeader,#txtSubStepHeader,#txtworkOrder').val("");
//         // $('#dashboard').addClass('active');
//         $('#woStatus,#tc,#nonconformance,#ipInspection').removeClass('active');
//     }

//     constructDownloadForm(path) {
//         this.API_BASE_URL = this.dataService.API_BASE_URL;
//         var url = this.API_BASE_URL + path;
//         var form = document.createElement("form");
//         form.method = "POST";
//         form.action = url;
//         form.encoding = "application/x-www-form-urlencoded";
//         document.body.appendChild(form);

//         return form;
//     }

//     clockOffNo() {
//         angular.element('#warnClock').modal('hide');
//         this.actuallyLogout(true);
//     }

//     clockOffYes() {
//         angular.element('#warnClock').modal('hide');
//         let sfeClock = {
//             "clockSn":        0,
//             "loginid":        this.userData.loginId,
//             "workOrder":      this.clock.workOrder,
//             "operationCode":  this.clock.operationCode,
//             "transactType":   "O",
//             "stepOrder":      this.clock.stepOrder,
//             "stepOrderSub":   this.clock.stepOrderSub,
//             "workCenter":     this.clock.workCenter,
//             "clockInOutTime": null,
//             "businessUnit":   this.clock.businessUnit,
//             "laborType":      this.clock.laborType,
//             "rejectDocument": this.clock.rejectDocument,
//             "deptNum":        this.clock.deptNum
//         };
//         let gWorkOrderStep = {};
//         let params = {
//             "sfeClock":       sfeClock,
//             "gWorkOrderStep": gWorkOrderStep
//         };
//         this.dataService.saveClockOnClockOffData(params).then(data => {
//             if (data.data.message) {
//                 this.warningMessage = data.data.message;
//                 angular.element("#warningMess").modal("show");
//             } else {
//                 this.actuallyLogout(true);
//             }
//         });
//     }

//     openOperationFind() {
//         let findFormParams = {};
//         findFormParams.appliesTo = [ 'APPLIES_TO_NC', 'APPLIES_TO_IP', 'APPLIES_TO_ROUTING', 'APPLIES_TO_SPC', 'APPLIES_TO_TC' ];
//         angular.element('#OperationFind').modal('show');
//         this.timeout(() => {
//             openOperationFindForm(this, findFormParams);
//         }, 0);
//     }

//     selectOperationFind(rowData) {
//         angular.element('#OperationFind').modal('hide');
//         if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
//             this.defaultOperationCode = rowData[0].operationCode;
//         }
//     }

//     getMenuAccessMatch (match) {
//         if (this.userData && this.userData.menuAccessMap) {
//             let key = Object.keys(this.userData.menuAccessMap).find(name => name.includes(match));
//             if (key) {
//                 return this.userData.menuAccessMap[key].accessType;
//             } else {
//                 return 'N';
//             }
//         } else {
//             return 'N';
//         }
//     }

//     userCanViewPageMatch (match) {
//         return this.getMenuAccessMatch(match) && this.getMenuAccessMatch(match) != 'N';
//     }

//     userCanViewPage(menuItem) {
//         // $log.info( "userCanViewPage: ", menuItem );
//         return (this.userData &&
//             this.userData.menuAccessMap &&
//             (!this.objectIsEmpty(this.userData.menuAccessMap[menuItem]) &&
//                 this.userData.menuAccessMap[menuItem].accessType != 'N'));
//     }

//     userCanViewPageForGt(menuItem) {
//         // $log.info( "userCanViewPage: ", menuItem );
//         return (!this.objectIsEmpty(this.userData.gtData && this.userData.gtData.gtAccessMap && this.userData.gtData.gtAccessMap[menuItem]) && this.userData.gtData.gtAccessMap[menuItem].accessType != 'N');
//     }

//     userCanEditPageForGt(menuItem) {
//         return (!this.objectIsEmpty(this.userData.gtData && this.userData.gtData.gtAccessMap && this.userData.gtData.gtAccessMap[menuItem])
//             && this.userData.gtData.gtAccessMap[menuItem].accessType == 'E');
//     }

//     showBusinessUnitInfo() {
//         this.buHomeScreenComment = "";
//         this.buHomeScreenAttachSettings.attachmentGrp = this.userData.businessUnitObj.attachGrpComments;
//         let memoTextReqDto = {
//             "moduleType":   "AC",
//             "rStatus":      "A",
//             "mtsn":         this.userData.businessUnitObj.homescreenCommentsMtsn,
//             "businessUnit": this.userData.businessUnit
//         };
//         if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
//             this.dataService.getMemoText(memoTextReqDto)
//                 .then(data => {
//                     if (data.data && data.data.text !== null && data.data.text !== "") {
//                         this.buHomeScreenComment = data.data.text;
//                     }
//                 });
//             angular.element('#businessUnitInfo').modal('show');
//             $('#businessUnitInfo .modal-content').resizable({
//                 "handles": 'e, w, n, s'
//             });
//             $('#businessUnitInfo .modal-dialog').draggable();
//         }
//     }

//     updateSelectedFavoriteMenu() {
//         getTreeListInstance(this.treeViewListGridContainer).saveEditData().then(() => {
//             this.selectedFavoriteMenu = [];
//             this.isSelectFavoriteModalOpen = false;
//             this.setToSelectedFavoriteMenu(this.favorite.acMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.amMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.caMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.chMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.dmMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.gtMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.ipMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.riMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.mdMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.apqMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.ncMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.smMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.snMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.spcMenu);
//             this.setToSelectedFavoriteMenu(this.favorite.tmMenu);
//             // save on server
//             let loginId = this.dataService.getUser().getUserData().loginId;
//             let ldata = angular.toJson(this.favorite);
//             let params = {
//                 "loginId": loginId,
//                 "lData":   ldata
//             };
//             this.dataService.saveUserFavorites(params).then(result => {
//                 console.log("result", result);
//             });
//         });
//     }

//     cancelSelectedFavoriteMenu() {
//         this.isSelectFavoriteModalOpen = false;
//     }

//     setToSelectedFavoriteMenu(module) {
//         let index = this.selectedFavoriteMenu.length;
//         for (let i = 0; i < module.length; i++) {
//             if (module[i].markedFavorite == true) {
//                 this.selectedFavoriteMenu[index] = module[i];
//                 index = index + 1;
//             }
//         }
//     }

//     getTreeListGridConfig() {
//         let gridConfig = new TreeListController().getGridDefaultConfig();
//         gridConfig.columns = this.getFavoriteGridColumns(this.vari[0]);
//         gridConfig.height = 400;
//         gridConfig.bindingOptions = {
//             "dataSource":            'vm.results',
//             "editing.allowUpdating": 'vm.treelistcanedit',
//         };
//         gridConfig.editing = {
//             "mode": 'cell'
//         };
//         gridConfig.columnChooser = {
//             "enabled": false
//         };
//         gridConfig.headerFilter = { "visible": false };

//         gridConfig.columnAutoWidth = true;
//         gridConfig.wordWrapEnabled = true;
//         gridConfig.keyExpr = "keyId";
//         gridConfig.parentIdExpr = "parentID";
//         gridConfig.showRowLines = true;
//         gridConfig.autoExpandAll = true;
//         gridConfig.onContentReady = (e) => {
//             $log.info('onContentReady', e);
//         };

//         gridConfig.onCellPrepared = (e) => {
//             if (e.data && e.column.dataField == 'markedFavorite' && e.data.checkBoxVisible == false) {
//                 var instance = e.cellElement.find(".dx-checkbox").dxCheckBox("instance");
//                 instance.option("visible", false);
//                 e.cellElement.off();
//             }
//         };

//         gridConfig.onSelectionChanged = (e) => {
//             $log.info('onSelectionChanged', e);
//         };
//         gridConfig.onRowClick = (e) => {
//             $log.info('onRowClick', e);
//         };

//         return gridConfig;
//     }

//     getFavoriteGridColumns(lang) {
//         let columns = [
//             {
//                 "dataField":    "name",
//                 "caption":      "MenuItem",
//                 "alignment":    "center",
//                 "allowEditing": false
//             },
//             {
//                 "dataField":          "markedFavorite",
//                 "caption":            "Favorite",
//                 "alignment":          "center",
//                 "allowEditing":       true,
//                 "dataType":           "boolean",
//                 "calculateCellValue": function (data) {
//                     let cellvalue = (data.markedFavorite == true) ? true : false;
//                     return cellvalue;
//                 },
//                 "setCellValue": function (rowData, value) {
//                     var newValue = (value == true ? true : false);
//                     this.defaultSetCellValue(rowData, newValue);
//                 },
//             }
//         ];
//         return columns;
//     }
//     manageFavorites() {
//         this.isSelectFavoriteModalOpen = true;
//         angular.element('#selectFavoriteModal').modal('show');
//         this.getFavoriteTreeView(this.selectedModule);
//     }

//     getUserFavorites() {
//         if (!this.dataService.getUser()) {
//             return;
//         }
//         let loginId = this.dataService.getUser().getUserData().loginId;
//         let params = {
//             "loginId": loginId
//         };

//         this.dataService.getUserFavorites(params).then(result => {
//             console.log("getUserFavorites", result);
//             if (result.data.ldata) {
//                 let ldata = angular.fromJson(result.data.ldata);
//                 this.selectedFavoriteMenu = [];
//                 this.getDefaultFavoriteMenu();
//                 this.setSelectedFavoriteMenu(ldata.acMenu, this.favorite.acMenu);
//                 this.setSelectedFavoriteMenu(ldata.amMenu, this.favorite.amMenu);
//                 this.setSelectedFavoriteMenu(ldata.caMenu, this.favorite.caMenu);
//                 this.setSelectedFavoriteMenu(ldata.chMenu, this.favorite.chMenu);
//                 this.setSelectedFavoriteMenu(ldata.dmMenu, this.favorite.dmMenu);
//                 this.setSelectedFavoriteMenu(ldata.gtMenu, this.favorite.gtMenu);
//                 this.setSelectedFavoriteMenu(ldata.ipMenu, this.favorite.ipMenu);
//                 this.setSelectedFavoriteMenu(ldata.riMenu, this.favorite.riMenu);
//                 this.setSelectedFavoriteMenu(ldata.mdMenu, this.favorite.mdMenu);
//                 this.setSelectedFavoriteMenu(ldata.apqMenu, this.favorite.apqMenu);
//                 this.setSelectedFavoriteMenu(ldata.ncMenu, this.favorite.ncMenu);
//                 this.setSelectedFavoriteMenu(ldata.smMenu, this.favorite.smMenu);
//                 this.setSelectedFavoriteMenu(ldata.snMenu, this.favorite.snMenu);
//                 this.setSelectedFavoriteMenu(ldata.spcMenu, this.favorite.spcMenu);
//                 this.setSelectedFavoriteMenu(ldata.tmMenu, this.favorite.tmMenu);
//                 this.setSelectedFavoriteMenu(ldata.rskMenu, this.favorite.rskMenu);
//             } else {
//                 this.getDefaultFavoriteMenu();
//             }
//         });
//     }

//     setSelectedFavoriteMenu(selectedMenu, defaultMenu) {
//         if (selectedMenu && defaultMenu) {
//             for (var i = 0; i < defaultMenu.length; i++) {
//                 for (var j = 0; j < selectedMenu.length; j++) {
//                     if ((defaultMenu[i].keyId == selectedMenu[j].keyId) && (selectedMenu[j].markedFavorite == true)) {
//                         defaultMenu[i].markedFavorite = true;
//                         this.selectedFavoriteMenu[this.selectedFavoriteMenu.length] = defaultMenu[i];
//                     }
//                 }
//             }
//         }
//     }

//     hasModuleAccess(moduleName) {
//         if (this.vari) {
//             let availableMenuItems = [];
//             switch (moduleName) {
//                 case 'MD':
//                     availableMenuItems = this.getMDMenu();
//                     break;
//                 case 'AM':
//                     availableMenuItems = this.getAMMenu();
//                     break;
//                 case 'CA':
//                     availableMenuItems = this.getCAMenu();
//                     break;
//                 case 'NC':
//                     availableMenuItems = this.getNCMenu();
//                     break;
//                 case 'SM':
//                     availableMenuItems = this.getSMMenu();
//                     break;
//                 case 'AC':
//                     availableMenuItems = this.getACMenu();
//                     break;
//                 case 'CH':
//                     availableMenuItems = this.getCHMenu();
//                     break;
//                 // case 'GT':
//                 //     availableMenuItems = this.getGTMenu();
//                 //     break;
//                 case 'TM':
//                     availableMenuItems = this.getTMMenu();
//                     break;
//                 case 'SPC':
//                     availableMenuItems = this.getSPCMenu();
//                     break;
//                 case 'DM':
//                     availableMenuItems = this.getDMMenu();
//                     break;
//                 case 'FME':
//                     availableMenuItems = this.getFMEMenu();
//                     break;
//                 case 'IP':
//                     availableMenuItems = this.getIPMenu();
//                     break;
//                 case 'RI':
//                     availableMenuItems = this.getRIMenu();
//                     break;
//                 case 'RSK':
//                     availableMenuItems = this.getRSKMenu();
//                     break;
//                 case 'SN':
//                     availableMenuItems = this.getSNMenu();
//                     break;
//                 case 'SFE':
//                     availableMenuItems = this.getSFEMenu();
//                     break;
//                 case 'TCM':
//                     availableMenuItems = this.getTCMMenu();
//                     break;
//                 case 'APQ':
//                     availableMenuItems = this.getAPQMenu();
//                     break;
//                 case 'CM':
//                     availableMenuItems = this.getCMMenu();
//                     break;
//                 default:
//                     availableMenuItems = [];
//                     break;
//             }
//             let menuItemCount = 0;
//             for (let i = 0; i < availableMenuItems.length; i++) {
//                 if (availableMenuItems[i].isAMIAccess) {
//                     menuItemCount++;
//                 }
//                 if (menuItemCount > 0) {
//                     break;
//                 }
//             }
//             return menuItemCount > 0;
//         } else {
//             return false;
//         }
//     }

//     getDefaultFavoriteMenu() {
//         this.favorite.acMenu = this.favorite.amMenu = this.favorite.caMenu = this.favorite.chMenu = this.favorite.dmMenu = this.favorite.fmeMenu = this.favorite.gtMenu =
//             this.favorite.ipMenu = this.favorite.ncMenu = this.favorite.riMenu = this.favorite.rskMenu = this.favorite.smMenu = this.favorite.snMenu =
//             this.favorite.spcMenu = this.favorite.tmMenu = this.favorite.tcmMenu = this.favorite.mdMenu = this.favorite.apqMenu = this.favorite.cmMenu = [];
//         if (this.vari) {
//             this.favorite.acMenu = this.getACMenu();
//             this.favorite.amMenu = this.getAMMenu();
//             this.favorite.caMenu = this.getCAMenu();
//             this.favorite.chMenu = this.getCHMenu();
//             this.favorite.dmMenu = this.getDMMenu();
//             this.favorite.fmeMenu = this.getFMEMenu();
//             this.favorite.gtMenu = this.getGTMenu();
//             this.favorite.ipMenu = this.getIPMenu();
//             this.favorite.ncMenu = this.getNCMenu();
//             this.favorite.riMenu = this.getRIMenu();
//             this.favorite.rskMenu = this.getRSKMenu();
//             this.favorite.smMenu = this.getSMMenu();
//             this.favorite.snMenu = this.getSNMenu();
//             this.favorite.spcMenu = this.getSPCMenu();
//             this.favorite.tmMenu = this.getTMMenu();
//             this.favorite.mdMenu = this.getMDMenu();
//             this.favorite.apqMenu = this.getAPQMenu();
//             this.favorite.tcmMenu = this.getTCMMenu();
//             this.favorite.cmMenu = this.getCMMenu();
//         }
//     }

//     isAccessForMenuItem(clickedItem) {
//         if (clickedItem.moduleName == "GT" && (!this.selectedStockRoom || !this.selectedStockRoom.gtype || !this.selectedStockRoom.stockRoom || !this.userData.gtData || !this.userData.gtData.gtAccessMap)) {
//             console.log("Please Select GT Tool Type and Stock Room from GT Mega Menu before continuing");
//             this.warningMessage = this.vari[0].SELECT_GT_TOOL_TYPE_AND_STOCK_ROOM_FROM_GT_MEGA_MENU;
//             angular.element('#warningMessageAMIAccess').modal('show');
//             return false;
//         } else if (clickedItem.moduleName == "GT") {
//             // GT Needs to be handled on its own due to favorites not knowing what gt type is selected on page load. Checkin and out needs to check all page parameters.
//             if ((this.userData.gtData.gtAccessMap[clickedItem.moduleAccess] && this.userData.gtData.gtAccessMap[clickedItem.moduleAccess].accessType && this.userData.gtData.gtAccessMap[clickedItem.moduleAccess].accessType != "N") ||
//                 (clickedItem.moduleAccess && clickedItem.moduleAccess == "GTfrmCheckIn" && (this.userData.gtData.gtAccessMap['GTfrmCheckInCustomer233'] != 'N' || this.userData.gtData.gtAccessMap['GTfrmCheckInEmp233'] != 'N' || this.userData.gtData.gtAccessMap['GTfrmCheckInSupplier233'] != 'N' || this.userData.gtData.gtAccessMap['GTfrmTransferInEmp233'] != 'N' )) ||
//                 (clickedItem.moduleAccess && clickedItem.moduleAccess == "GTfrmCheckOut" && (this.userData.gtData.gtAccessMap['GTfrmCheckOutCustomer233'] != 'N' || this.userData.gtData.gtAccessMap['GTfrmCheckOutEmp233'] != 'N' || this.userData.gtData.gtAccessMap['GTfrmCheckOutSupplier233'] != 'N' || this.userData.gtData.gtAccessMap['GTfrmTransferOutEmp233'] != 'N' ))) {
//                 console.log("You have permission to launch the selected link!");
//                 let accessType = this.userData.gtData.gtAccessMap[clickedItem.moduleAccess] ? this.userData.gtData.gtAccessMap[clickedItem.moduleAccess].accessType : "";
//                 this.updateOpenItems(clickedItem, accessType);
//                 this.updateDocumentTitle(clickedItem);
//                 this.navigateTo(clickedItem.url, accessType);
//                 return true;
//             } else {
//                 console.log("You don't have permission to launch the selected link!");
//                 this.warningMessage = "You don't have permission to launch the selected link!";
//                 angular.element('#warningMessageAMIAccess').modal('show');
//                 return false;
//             }
//         } else if (clickedItem.isAMIAccess) {
//             console.log("You have permission to launch the selected link!");
//             // this.$state.go(clickedItem.url);
//             this.updateOpenItems(clickedItem, clickedItem.accessType);
//             this.updateDocumentTitle(clickedItem);
//             this.navigateTo(clickedItem.url, clickedItem.accessType);
//             return true;
//         } else {
//             console.log("You don't have permission to launch the selected link!");
//             //TODO: need to update warning message
//             this.warningMessage = "You don't have permission to launch the selected link!";
//             angular.element('#warningMessageAMIAccess').modal('show');
//             return false;
//         }
//     }

//     getSFEMenu() {
//         let menu = this.getShopFloorExecution(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getRIMenu() {
//         let menu = this.getReceivingInspection(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getTCMMenu() {
//         let menu = this.getTemperatureControlledMaterial(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getMDMenu() {
//         let menu = this.getMasterDataManagement(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getAPQMenu() {
//         let menu = this.getAdvProductQuality(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getTMMenu() {
//         let menu = this.getTrainingManagement(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getSPCMenu() {
//         let menu = this.getStatisticalProcessControl(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getSNMenu() {
//         let menu = this.getConfigurationManagement(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getSMMenu() {
//         let menu = this.getSupplierManagement(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getNCMenu() {
//         let menu = this.getNonconformance(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getIPMenu() {
//         let menu = this.getInProcessInspection(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getGTMenu() {
//         let menu = this.getGageTool(this.vari[0], true).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getDMMenu() {
//         let menu = this.getDocumentManagement(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getFMEMenu() {
//         let menu = this.getFailureModeEffects(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getCHMenu() {
//         let menu = this.getComplaintHandling(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getCAMenu() {
//         let menu = this.getCorrectiveAction(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getAMMenu() {
//         let menu = this.getAuditManagement(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getRSKMenu() {
//         let menu = this.getRiskManagement(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     getCMMenu() {
//         let menu = this.getChangeManagement(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(menu);
//     }

//     buildFavoritesMenu(acMenu) {
//         let acFavs = [];
//         let keyId = 1;
//         for (let i = 0; i < acMenu.length; i++) {
//             let parentId = 0;
//             if (acMenu[i].menuName) {
//                 parentId = keyId;
//                 let heading = {
//                     "keyId":           keyId++,
//                     "name":            acMenu[i].menuName,
//                     "markedFavorite":  false,
//                     "parentId":        0,
//                     "checkBoxVisible": false,
//                     "moduleName":      acMenu[i].moduleName || "",
//                     "moduleAccess":    acMenu[i].moduleAccess || ""
//                 };
//                 acFavs.push(heading);
//                 if (acMenu[i].ul && acMenu[i].ul.length > 0) {
//                     for (let k = 0; k < acMenu[i].ul.length; k++) {
//                         let menuItem = acMenu[i].ul[k];
//                         if (menuItem.name) {
//                             parentId = keyId;
//                             let subHeading = {
//                                 "keyId":           keyId++,
//                                 "name":            menuItem.name,
//                                 "markedFavorite":  false,
//                                 "parentId":        parentId,
//                                 "checkBoxVisible": false,
//                                 "moduleName":      menuItem.moduleName || "",
//                                 "moduleAccess":    menuItem.moduleAccess || ""
//                             };
//                             acFavs.push(subHeading);
//                         }
//                         if (menuItem.li) {
//                             for (let j = 0; j < menuItem.li.length; j++) {
//                                 let rowItem = {
//                                     "keyId":           keyId++,
//                                     "name":            menuItem.li[j].name,
//                                     "markedFavorite":  false,
//                                     "url":             menuItem.li[j].url,
//                                     "isAMIAccess":     (menuItem.li[j].accessType == "E" || menuItem.li[j].accessType == "V") ? true : false,
//                                     "accessType":      menuItem.li[j].accessType,
//                                     "parentID":        parentId,
//                                     "checkBoxVisible": true,
//                                     "moduleName":      menuItem.li[j].moduleName || "",
//                                     "parentName":      menuItem.li[j].parentName || "",
//                                     "moduleAccess":    menuItem.li[j].moduleAccess || ""
//                                 };
//                                 acFavs.push(rowItem);
//                             }
//                         }
//                     }
//                 }
//             }
//         }
//         return acFavs;
//     }

//     getACMenu(lang) {
//         let acMenu = this.getAccessControl(this.vari[0]).megaMenu.menuItem;
//         return this.buildFavoritesMenu(acMenu);
//     }

//     modifyOpenItemsArray(toState) {
//         // let toStateSplits = toState.name.split('.');
//         // for (let openItem in this.openItemsArray) {
//         //     let possibleParentState = this.openItemsArray[openItem].url.split('.');
//         //     if (possibleParentState.length > 1) {
//         //         let count = 0;
//         //         for (let toStateSplitItem in toStateSplits) {
//         //             if (possibleParentState.indexOf(toStateSplits[toStateSplitItem]) > -1) {
//         //                 count++;
//         //             }
//         //         }
//         //         if (count > 1) {
//         //             this.openItemsArray[openItem].url = toState.name;
//         //             return;
//         //         }
//         //     }
//         // }
//         for (let openItem in this.openItemsArray) {
//             if (toState.name.startsWith(this.openItemsArray[openItem].parentName)) {
//                 this.openItemsArray[openItem].url = toState.name;
//             }
//         }
//     }

//     navigateTo(stateUri, accessType) {
//         this.$state.go(stateUri, { "accessType": accessType });
//     }

//     updateOpenItems(clickedItem, accessType) {
//         console.log('Clicked on ' + clickedItem.url);
//         this.dataService.initStartMs();
//         let recentlyUsed = {
//             "id":         clickedItem.url, //Unchangeable
//             "url":        clickedItem.url, //It changes when we go to different tab in same screen
//             "name":       clickedItem.name,
//             "imageUri":   angular.copy(this.clickedItemIconUri),
//             "accessType": accessType,
//             "parentName": clickedItem.parentName // Don't you dare change
//         };
//         let isAlreadyExist = this.openItemsArray.find(x => x.id === clickedItem.url);
//         if (!isAlreadyExist) {
//             this.openItemsArray.unshift(recentlyUsed);
//             if (this.openItemsArray.length > 10) {
//                 this.openItemsArray.pop();
//             }
//         }
//     }

//     updateDocumentTitle(clickedItem) {
//         document.title = "TIPQA - " + clickedItem.name;
//     }

//     megaMenu(menuName, clickedItemIconUri, elemId) {
//         this.clickedItemIconUri = clickedItemIconUri;
//         this.isMegaMenu = true;
//         this.isFavorite = false;
//         this.isGtMenu = false;
//         console.log(megaMenu);
//         $("*").removeClass("bold-main-menu");
//         switch (menuName) {
//             case 'MASTER_DATA': {
//                 $("#masterDataMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getMasterDataManagement(this.vari[0]);
//                 break;
//             }
//             case 'APQ': {
//                 $("#apqMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getAdvProductQuality(this.vari[0]);
//                 break;
//             }
//             case 'AM': {
//                 $("#amMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getAuditManagement(this.vari[0]);
//                 break;
//             }
//             case 'CA': {
//                 $("#caMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getCorrectiveAction(this.vari[0]);
//                 break;
//             }
//             case 'CM': {
//                 $("#cmMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getChangeManagement(this.vari[0]);
//                 break;
//             }
//             case 'NC': {
//                 $("#ncMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getNonconformance(this.vari[0]);
//                 break;
//             }
//             case 'SM': {
//                 $("#smMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getSupplierManagement(this.vari[0]);
//                 break;
//             }
//             case 'AC': {
//                 $("#acMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getAccessControl(this.vari[0]);
//                 break;
//             }
//             case 'CH': {
//                 $("#chMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getComplaintHandling(this.vari[0]);
//                 break;
//             }
//             case 'GT': {
//                 this.e = {
//                     "megaMenu": {
//                         "heading":  this.vari[0].GAGE_AND_TOOL_MANAGEMENT,
//                         "menuItem": []
//                     }
//                 };
//                 this.isGtMenu = true;

//                 if (!this.selectedStockRoom) {
//                     this.selectAssetTypeStockRoom();
//                 }

//                 this.megaMenuItem = {};

//                 if (this.selectedStockRoom) {
//                     this.megaMenuItem = this.getGageTool(this.vari[0]);
//                 }
//                 $("#gtMenuLink").addClass("bold-main-menu");
//                 break;
//             }
//             case 'TM': {
//                 $("#tmMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getTrainingManagement(this.vari[0]);
//                 break;
//             }
//             case 'SPC': {
//                 $("#spcMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getStatisticalProcessControl(this.vari[0]);
//                 break;
//             }
//             case 'DM': {
//                 $("#dmMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getDocumentManagement(this.vari[0]);
//                 break;
//             }
//             case 'FME': {
//                 $("#fmeMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getFailureModeEffects(this.vari[0]);
//                 break;
//             }
//             case 'IP': {
//                 $("#ipMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getInProcessInspection(this.vari[0]);
//                 break;
//             }
//             case 'RI': {
//                 $("#" + elemId).addClass("bold-main-menu");
//                 this.megaMenuItem = this.getReceivingInspection(this.vari[0]);
//                 break;
//             }
//             case 'RSK': {
//                 $("#" + elemId).addClass("bold-main-menu");
//                 this.megaMenuItem = this.getRiskManagement(this.vari[0]);
//                 break;
//             }
//             case 'SN': {
//                 $("#snMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getConfigurationManagement(this.vari[0]);
//                 break;
//             }
//             case 'SFE': {
//                 $("#sfeMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getShopFloorExecution(this.vari[0]);
//                 break;
//             }
//             case 'TCM': {
//                 $("#tcmMenuLink").addClass("bold-main-menu");
//                 this.megaMenuItem = this.getTemperatureControlledMaterial(this.vari[0]);
//                 break;
//             }
//             case 'Favorites': {
//                 this.waitForUserData();
//                 $log.info("selectedFavoriteMenu: ", this.selectedFavoriteMenu);
//                 this.isMegaMenu = false;
//                 this.isFavorite = true;
//                 break;
//             }
//             default:
//                 this.megaMenuName = {};
//         }

//         if (this.isFavorite) {
//             angular.element('#favoritesMenu').modal('show');
//             angular.element('#megaMenu').modal('hide');

//             if (this.isSelectFavoriteModalOpen == true) {
//                 angular.element('#selectFavoriteModal').modal('show');
//             }
//         } else {
//             let getActiveMenuObj = this.getActiveMenuObjForMegaMennPerModule(this.megaMenuItem);
//             if (getActiveMenuObj.activeMenus == 1 && getActiveMenuObj.singleActiveMenupath.includes("app") && !this.isGtMenu) {
//                 angular.element('#favoritesMenu').modal('hide');
//                 angular.element('#selectFavoriteModal').modal('hide');
//                 this.$state.go(getActiveMenuObj.singleActiveMenupath, { "accessType": getActiveMenuObj.singleActiveMenuAccessType, "module": getActiveMenuObj.singleActiveMenuModule });
//             } else if (getActiveMenuObj.activeMenus == 0 && !this.isGtMenu) {
//                 angular.element('#favoritesMenu').modal('hide');
//                 angular.element('#selectFavoriteModal').modal('hide');
//             } else {
//                 angular.element('#megaMenu').modal('show');
//                 angular.element('#favoritesMenu').modal('hide');
//                 angular.element('#selectFavoriteModal').modal('hide');
//                 $(".dx-popup-normal").hide();   //38364 - Hide column chooser when mega menu opens
//             }
//         }
//     }

//     getShopFloorExecution(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.SHOP_FLOOR_EXECUTION,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     /*{
//                                         "isVisible":  this.userCanViewPage('SNfrmSnConfiguration5'),
//                                         "name":       lang.MASS_DATA_ENTRY,
//                                         "url":        "app.traceconfigmassdataentry",
//                                         "parentName": "app.traceconfigmassdataentry",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnConfiguration5 ? this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType : "N",
//                                     },*/
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmManufacturingPlan822'),
//                                         "name":       lang.MANUFACTURING_PLAN,
//                                         "url":        "app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist",
//                                         "parentName": "app.masterdata.mdmanufacturingplan",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmGSerialAssignments822') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SERIALNUM_ASSIGNMENT,
//                                         "url":        "app.serialassign",
//                                         "parentName": "app.serialassign",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmGSerialAssignments822 ? this.userData.menuAccessMap.SFEfrmGSerialAssignments822.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmSfeProcess822') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SHOP_FLOOR,
//                                         "url":        "app.shopfloorexecution.sfelist",
//                                         "parentName": "app.shopfloorexecution",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmSfeProcess822 ? this.userData.menuAccessMap.SFEfrmSfeProcess822.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmSfeWorkInstructions822') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.WORK_INSTRUCTION,
//                                         "url":        "app.workinstruction.workinstructionquery",
//                                         "parentName": "app.workinstruction",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822 ? this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmWorkOrderPriority822') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.WORK_ORDER_PRIORITY,
//                                         "url":        "app.masterdata.mdworkorder.woquery",
//                                         "parentName": "app.masterdata.mdworkorder",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmWorkOrderPriority822 ? this.userData.menuAccessMap.SFEfrmWorkOrderPriority822.accessType : "N",
//                                         "module":     "sfeWoPriority"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmSfeWOTravelerRpt858') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.WORK_ORDER_TRAVELER,
//                                         "url":        "app.workordertraveller",
//                                         "parentName": "app.workordertraveller",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmSfeWOTravelerRpt858 ? this.userData.menuAccessMap.SFEfrmSfeWOTravelerRpt858.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmSfeDataSegmentExport858') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.DATA_SEGMENT_EXPORT,
//                                         "url":        "app.datasegmentexport.datasegmentexportlist",
//                                         "parentName": "app.datasegmentexport",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmSfeDataSegmentExport858 ? this.userData.menuAccessMap.SFEfrmSfeDataSegmentExport858.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmGOperation828'),
//                                         "name":       lang.OPERATION_CODE,
//                                         "url":        "app.operationcode.operationcodequery",
//                                         "parentName": "app.operationcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmGOperation828 ? this.userData.menuAccessMap.SFEfrmGOperation828.accessType : "N",
//                                         "module":     "SFE"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmSnSpecInstruct828'),
//                                         "name":       lang.SPECIFIC_INSTRUCTIONS,
//                                         "url":        "app.codemaintenance.specificinstruction.specificinstructionquery",
//                                         "parentName": "app.codemaintenance.specificinstruction",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmSnSpecInstruct828 ? this.userData.menuAccessMap.SFEfrmSnSpecInstruct828.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmSfeWorkOrderPriority828') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SFE_WORK_ORDER_PRIORITY,
//                                         "url":        "app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityquery",
//                                         "parentName": "app.codemaintenance.sfeworkorderpriority",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmSfeWorkOrderPriority828 ? this.userData.menuAccessMap.SFEfrmSfeWorkOrderPriority828.accessType : "N"
//                                     },
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpCommodityToCriteria121'),
//                                         "name":       lang.COMMODITY_TO_COMMON_RELATION,
//                                         "url":        "app.ipcommoditytocommonrelation.commoditytocommonquery",
//                                         "parentName": "app.ipcommoditytocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpCommodityToCriteria121 ? this.userData.menuAccessMap.IPfrmIpCommodityToCriteria121.accessType : "N",
//                                         "module":     "SFE"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpCommCrit121'),
//                                         "name":       lang.COMMON_CRITERIA,
//                                         "url":        "app.ipcommoncriteria.ipcommoncriteriaquery",
//                                         "parentName": "app.ipcommoncriteria",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpCommCrit121 ? this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType : "N",
//                                         "module":     "SFE"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmIpFirstReceipt827'),
//                                         "name":       lang.FAI_INSPECT,
//                                         "url":        "app.fai.faiquery",
//                                         "parentName": "app.fai",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmIpFirstReceipt827 ? this.userData.menuAccessMap.SFEfrmIpFirstReceipt827.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpOperationToCrit121'),
//                                         "name":       lang.OPERATION_COMMON_RELATION,
//                                         "url":        "app.operationtocommonrelation.operationtocommonquery",
//                                         "parentName": "app.operationtocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpOperationToCrit121 ? this.userData.menuAccessMap.IPfrmIpOperationToCrit121.accessType : "N",
//                                         "module":     "SFE"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpPgrpToCrit121'),
//                                         "name":       lang.PART_GROUP_TO_COMMON_RELATION,
//                                         "url":        "app.partgrouptocommonrelation.partgrouptocommonquery",
//                                         "parentName": "app.partgrouptocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpPgrpToCrit121 ? this.userData.menuAccessMap.IPfrmIpPgrpToCrit121.accessType : "N",
//                                         "module":     "SFE"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpProcessToCrit121'),
//                                         "name":       lang.PROCESS_TO_COMMON_RELATION,
//                                         "url":        "app.processtocommonrelation.processtocommonrelationquery",
//                                         "parentName": "app.processtocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpProcessToCrit121 ? this.userData.menuAccessMap.IPfrmIpProcessToCrit121.accessType : "N",
//                                         "module":     "SFE"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmGRouting827'),
//                                         "name":       lang.ROUTING,
//                                         "url":        "app.masterdata.mdrouting.mdroutingquery",
//                                         "parentName": "app.masterdata.mdrouting",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmGRouting827 ? this.userData.menuAccessMap.SFEfrmGRouting827.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpCriteria121'),
//                                         "name":       lang.SPECIFIC_CRITERIA,
//                                         "url":        "app.specificcriteria.specificcriteriaquery",
//                                         "parentName": "app.specificcriteria",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpCriteria121 ? this.userData.menuAccessMap.IPfrmIpCriteria121.accessType : "N",
//                                         "module":     "SFE"

//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SFEfrmGWorkOrders822') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.WORK_ORDER,
//                                         "url":        "app.masterdata.mdworkorder.woquery",
//                                         "parentName": "app.masterdata.mdworkorder",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SFEfrmGWorkOrders822 ? this.userData.menuAccessMap.SFEfrmGWorkOrders822.accessType : "N",
//                                         "module":     "SFE"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [ {
//                             "li": [ {
//                                 "isVisible":  this.userCanViewPage('IPfrmIpSetup478') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.IP_GLOBAL_SETUP_PARAMS,
//                                 "url":        "app.ipglobalparams.ipglobalparamshistory",
//                                 "parentName": "app.ipglobalparams",
//                                 "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpSetup478 ? this.userData.menuAccessMap.IPfrmIpSetup478.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('IPfrmIpType478') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.IP_TYPE_PARAMS,
//                                 "url":        "app.iptypeparams.iptypeparamslist",
//                                 "parentName": "app.iptypeparams",
//                                 "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpType478 ? this.userData.menuAccessMap.IPfrmIpType478.accessType : "N"
//                             }, ]
//                         } ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getConfigurationManagement(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.CONFIGURATION_MANAGEMENT,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSNInternal5') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.INTERNAL_CUST_SERIAL_NUM_REL,
//                                         "url":        "app.internalcustserialnumrel.internalcustserialnumrelquery",
//                                         "parentName": "app.internalcustserialnumrel",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSNInternal5 ? this.userData.menuAccessMap.SNfrmSNInternal5.accessType : "N"
//                                     },
//                                     /*{
//                                         "isVisible":  this.userCanViewPage('SNfrmSnConfiguration5'),
//                                         "name":       lang.MASS_DATA_ENTRY,
//                                         "url":        "app.traceconfigmassdataentry",
//                                         "parentName": "app.traceconfigmassdataentry",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnConfiguration5 ? this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType : "N",
//                                     },*/
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmGSerialAssignments5') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SERIALNUM_ASSIGNMENT,
//                                         "url":        "app.serialassign",
//                                         "parentName": "app.serialassign",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmGSerialAssignments5 ? this.userData.menuAccessMap.SNfrmGSerialAssignments5.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnSessionVars5') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SESSION_VARIABLES,
//                                         "url":        "app.tcsessionvariables",
//                                         "parentName": "app.tcsessionvariables",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnSessionVars5 ? this.userData.menuAccessMap.SNfrmSnSessionVars5.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnTestInsp5') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.TEST_INSPECTION,
//                                         "url":        "app.testinspect.testinspectcreate",
//                                         "parentName": "app.testinspection",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnTestInsp5 ? this.userData.menuAccessMap.SNfrmSnTestInsp5.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnBOM5'),
//                                         "name":       lang.TRACEABLE_BOM,
//                                         "url":        "app.traceablebom.traceablebomquery",
//                                         "parentName": "app.traceablebom",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnBOM5 ? this.userData.menuAccessMap.SNfrmSnBOM5.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnConfiguration5') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.TRACEABLE_CONFIGURATION,
//                                         "url":        "app.traceableconfiguration.tclist",
//                                         "parentName": "app.traceableconfiguration",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnConfiguration5 ? this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType : "N",
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmViewDPMResults5') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.VIEW_DPM_RESULTS,
//                                         "url":        "app.viewdpmresults.viewdpmresultsquery",
//                                         "parentName": "app.viewdpmresults",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmViewDPMResults5 ? this.userData.menuAccessMap.SNfrmViewDPMResults5.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnLogEvents5') && this.userData.licenseInfo.fleetManagement,
//                                         "name":       lang.LOG_EVENTS,
//                                         "url":        "app.logevents.logeventsquery",
//                                         "parentName": "app.logevents",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnLogEvents5 ? this.userData.menuAccessMap.SNfrmSnLogEvents5.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmMTBFReporting1147') && this.userData.licenseInfo.fleetManagement,
//                                         "name":       lang.MTBF_REPORTING,
//                                         "url":        "app.snreports.mtbfreporting",
//                                         "parentName": "app.snreports",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmMTBFReporting1147 ? this.userData.menuAccessMap.SNfrmMTBFReporting1147.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnSpecInstruct218'),
//                                         "name":       lang.SPECIFIC_INSTRUCTIONS,
//                                         "url":        "app.codemaintenance.specificinstruction.specificinstructionquery",
//                                         "parentName": "app.codemaintenance.specificinstruction",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnSpecInstruct218 ? this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType : "N"
//                                     },

//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmGSerialAssign214'),
//                                         "name":       lang.SERIAL_NUMBER_ASSIGNMENTS,
//                                         "url":        "app.serialnumassignments.serialnumassignmentsquery",
//                                         "parentName": "app.serialnumassignments",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmGSerialAssign214 ? this.userData.menuAccessMap.SNfrmGSerialAssign214.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnItemStatus214'),
//                                         "name":       lang.TRACEABLE_ELEMENT_STATUS,
//                                         "url":        "app.traceelementstatus.traceelementstatusquery",
//                                         "parentName": "app.traceelementstatus",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnItemStatus214 ? this.userData.menuAccessMap.SNfrmSnItemStatus214.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnTransHist214'),
//                                         "name":       lang.TRACEABLE_ELEMENT_TRANSACTIONS,
//                                         "url":        "app.traceableelementtransactions.traceableelementtransactionsquery",
//                                         "parentName": "app.traceableelementtransactions",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnTransHist214 ? this.userData.menuAccessMap.SNfrmSnTransHist214.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnEvents214') && this.userData.licenseInfo.fleetManagement,
//                                         "name":       lang.EVENTS,
//                                         "url":        "app.codemaintenance.events.eventsquery",
//                                         "parentName": "app.codemaintenance.events",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnEvents214 ? this.userData.menuAccessMap.SNfrmSnEvents214.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnSetup482'),
//                                         "name":       lang.SN_PARAMTERS,
//                                         "url":        "app.snparams.snparamshistlist",
//                                         "parentName": "app.snparams",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnSetup482 ? this.userData.menuAccessMap.SNfrmSnSetup482.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnDeviceHistRptSetup482') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SN_PROCESS_REPORT_TYPE,
//                                         "url":        "app.snprocreporttype.snprocreporttypelist",
//                                         "parentName": "app.snprocreporttype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnDeviceHistRptSetup482 ? this.userData.menuAccessMap.SNfrmSnDeviceHistRptSetup482.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmNotificationTemplate482'),
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.snnotificationtemplate",
//                                         "parentName": "app.snnotificationtemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmNotificationTemplate482 ? this.userData.menuAccessMap.SNfrmNotificationTemplate482.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };

//         return megaMenu;
//     }

//     getReceivingInspection(lang) {
//         let megaMenu = (this.userData.restrictSupplier) ? {
//             "megaMenu": {
//                 "heading":  lang.SOURCE_INSPECTION,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('RIfrmRIInspect2') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SOURCE_INSPECTION,
//                                         "url":        "app.sourceinspection.sourcelist",
//                                         "parentName": "app.sourceinspection",
//                                         "accessType": (this.userData.menuAccessMap.RIfrmRIInspect2 ? this.userData.menuAccessMap.RIfrmRIInspect2.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('RIfrmRiPoLineItem2'),
//                                         "name":       lang.PURCHASING_DETAIL,
//                                         "url":        "app.suppliermanagement.purchasingdetail.querybuild",
//                                         "parentName": "app.suppliermanagement.purchasingdetail",
//                                         "accessType": (this.userData.menuAccessMap.RIfrmRiPoLineItem2 ? this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType : "N")
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         } : {
//             "megaMenu": {
//                 "heading":  lang.RECEIVING_INSPECTION,
//                 "menuItem": [ {
//                     "menuName": lang.PROCESS,
//                     "ul":       [ {
//                         "li": [
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmLocationField2') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.MAINTAIN_LOCATION_BY_INSPECTION,
//                                 "url":        "app.rimaintainlocbyinspection.rimaintainlocbyinspectionquery",
//                                 "parentName": "app.rimaintainlocbyinspection",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmLocationField2 ? this.userData.menuAccessMap.RIfrmLocationField2.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiPoLineItem2'),
//                                 "name":       lang.PURCHASING_DETAIL,
//                                 "url":        "app.suppliermanagement.purchasingdetail.querybuild",
//                                 "parentName": "app.suppliermanagement.purchasingdetail",
//                                 "accessType": (this.userData.menuAccessMap.RIfrmRiPoLineItem2 ? this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType : "N")
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRIInspect2') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.RECEIVING_INSPECTION,
//                                 "url":        "app.receivinginspection.receivinginspectionlist",
//                                 "parentName": "app.receivinginspection",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRIInspect2 ? this.userData.menuAccessMap.RIfrmRIInspect2.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiCharacteristicManagement2'),
//                                 "name":       lang.CHARACTERISTIC_MANAGEMENT,
//                                 "url":        "app.charmanagement.charmanagementquery",
//                                 "parentName": "app.charmanagement",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiCharacteristicManagement2 ? this.userData.menuAccessMap.RIfrmRiCharacteristicManagement2.accessType : "N",
//                                 "module":     "RI"
//                             }
//                         ]
//                     },
//                     {
//                         "name": lang.PRIORITY_LIST,
//                         "li":   [
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmPriorityReceiver23') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.BY_INSPECTION,
//                                 "url":        "app.riprioritybyinspection.riprioritybyinspectionquery",
//                                 "parentName": "app.riprioritybyinspection",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmPriorityReceiver23 ? this.userData.menuAccessMap.RIfrmPriorityReceiver23.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiPriorityPart23') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.BY_PART_NUMBER,
//                                 "url":        "app.riprioritybypartnumber.riprioritybypartnumberquery",
//                                 "parentName": "app.riprioritybypartnumber",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiPriorityPart23 ? this.userData.menuAccessMap.RIfrmRiPriorityPart23.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiPriorityPo23') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.BY_PO_LINE_NUMBER,
//                                 "url":        "app.riprioritybypolinenumber.riprioritybypolinenumberquery",
//                                 "parentName": "app.riprioritybypolinenumber",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiPriorityPo23 ? this.userData.menuAccessMap.RIfrmRiPriorityPo23.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiPriorityProject23') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.BY_PROJECT,
//                                 "url":        "app.riprioritybyproject.riprioritybyprojectquery",
//                                 "parentName": "app.riprioritybyproject",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiPriorityProject23 ? this.userData.menuAccessMap.RIfrmRiPriorityProject23.accessType : "N"
//                             }
//                         ]
//                     }
//                     ]
//                 },
//                 {
//                     "menuName": lang.REPORTS,
//                     "ul":       [
//                         {
//                             "li": [
//                                 {
//                                     "isVisible":  this.userCanViewPage('RIfrmRiFirstArticleRpt36'),
//                                     "name":       lang.FIRST_ARTICLE_INSPECTION,
//                                     "url":        "app.rifaireport",
//                                     "parentName": "app.rifaireport",
//                                     "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiFirstArticleRpt36 ? this.userData.menuAccessMap.RIfrmRiFirstArticleRpt36.accessType : "N"
//                                 },
//                                 {
//                                     "isVisible":  this.userCanViewPage('RIfrmRiWarning36') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                     "name":       lang.RI_WARNING,
//                                     "url":        "app.riwarning.riwarningschedule",
//                                     "parentName": "app.riwarning",
//                                     "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiWarning36 ? this.userData.menuAccessMap.RIfrmRiWarning36.accessType : "N"
//                                 },
//                                 {
//                                     "isVisible":  this.userCanViewPage('RIfrmRiLotCertificationLetterRpt36') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                     "name":       lang.LOT_CERTIFICATION_LETTER,
//                                     "url":        "app.rilotcertificationletter",
//                                     "parentName": "app.rilotcertificationletter",
//                                     "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiLotCertificationLetterRpt36 ? this.userData.menuAccessMap.RIfrmRiLotCertificationLetterRpt36.accessType : "N"
//                                 },
//                             ]
//                         }
//                     ]
//                 },
//                 {
//                     "menuName": lang.ADMINISTRATION,
//                     "ul":       [ {
//                         "name": lang.CODE_MAINTENANCE,
//                         "li":   [
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmGClauseCode92'),
//                                 "name":       lang.CLAUSE,
//                                 "url":        "app.riclause.riclausequery",
//                                 "parentName": "app.riclause",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmGClauseCode92 ? this.userData.menuAccessMap.RIfrmGClauseCode92.accessType : "N"
//                             },
//                         ]
//                     },
//                     {
//                         "name": lang.GENERAL,
//                         "li":   [
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmClauseToCriteria70'),
//                                 "name":       lang.CLAUSE_TO_COMMON_RELATION,
//                                 "url":        "app.riclausetocommonrelation.riclausetocritclausequery",
//                                 "parentName": "app.riclausetocommonrelation",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmClauseToCriteria70 ? this.userData.menuAccessMap.RIfrmClauseToCriteria70.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiCommodityToCriteria70'),
//                                 "name":       lang.COMMODITY_TO_COMMON_RELATION,
//                                 "url":        "app.ricommoditytocommonrelation.ricommodityquery",
//                                 "parentName": "app.ricommoditytocommonrelation",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiCommodityToCriteria70 ? this.userData.menuAccessMap.RIfrmRiCommodityToCriteria70.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRICommCrit70'),
//                                 "name":       lang.COMMON_CRITERIA,
//                                 "url":        "app.ricommoncriteria.ricommoncriteriaquery",
//                                 "parentName": "app.ricommoncriteria",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRICommCrit70 ? this.userData.menuAccessMap.RIfrmRICommCrit70.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiDefaultCriteria70'),
//                                 "name":       lang.DEFAULT_CRITERIA,
//                                 "url":        "app.ridefaultcriteria",
//                                 "parentName": "app.ridefaultcriteria",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiDefaultCriteria70 ? this.userData.menuAccessMap.RIfrmRiDefaultCriteria70.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiFirstArticle70'),
//                                 "name":       lang.FAI_INSPECT,
//                                 "url":        "app.rifai.rifaiquery",
//                                 "parentName": "app.rifai",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiFirstArticle70 ? this.userData.menuAccessMap.RIfrmRiFirstArticle70.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiPgrpToCrit70'),
//                                 "name":       lang.PART_GROUP_TO_COMMON_RELATION,
//                                 "url":        "app.ripartgrouptocommonrelation.ripartgroupquery",
//                                 "parentName": "app.ripartgrouptocommonrelation",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiPgrpToCrit70 ? this.userData.menuAccessMap.RIfrmRiPgrpToCrit70.accessType : "N",
//                                 "module":     "RI"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiRecord70') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.RECEIVING_INSPECTION_MAINTENANCE,
//                                 "url":        "app.rimaintenance.rimaintenancelist",
//                                 "parentName": "app.rimaintenance",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiRecord70 ? this.userData.menuAccessMap.RIfrmRiRecord70.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRiMaster70'),
//                                 "name":       lang.RI_MASTER_RELATION,
//                                 "url":        "app.rimasterrelation.rimasterrelationquery",
//                                 "parentName": "app.rimasterrelation",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiMaster70 ? this.userData.menuAccessMap.RIfrmRiMaster70.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRISkipLotTmpl70'),
//                                 "name":       lang.SKIP_LOT,
//                                 "url":        "app.riskiplotgeneral.riskiplotgeneralquery",
//                                 "parentName": "app.riskiplotgeneral",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRISkipLotTmpl70 ? this.userData.menuAccessMap.RIfrmRISkipLotTmpl70.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('RIfrmRICriteria70'),
//                                 "name":       lang.SPECIFIC_CRITERIA,
//                                 "url":        "app.rispecificcriteria.rispecificcriteriaquery",
//                                 "parentName": "app.rispecificcriteria",
//                                 "accessType": this.userData && this.userData.menuAccessMap.RIfrmRICriteria70 ? this.userData.menuAccessMap.RIfrmRICriteria70.accessType : "N"
//                             }
//                         ]
//                     },
//                     {
//                         "name": lang.MODULE_SETUP,
//                         "li":   [ {
//                             "isVisible":  this.userCanViewPage('RIfrmRiSetup480'),
//                             "name":       lang.RI_PARAMETERS,
//                             "url":        "app.riparameters.activation",
//                             "parentName": "app.riparameters",
//                             "accessType": this.userData && this.userData.menuAccessMap.RIfrmRiSetup480 ? this.userData.menuAccessMap.RIfrmRiSetup480.accessType : "N"
//                         } ]
//                     } ]
//                 } ]
//             }
//         };
//         return megaMenu;
//     }

//     getUserAccessTypeValue(key) {
//         return this.userData.menuAccessMap[key] ? this.userData.menuAccessMap[key].accessType : "N";
//     }

//     getTemperatureControlledMaterial(lang) {
//         const megaMenu = (this.userData.restrictSupplier) ?
//             {
//                 "megaMenu": {
//                     "heading":  lang.TEMPERATURE_CONTROLLED_MATERIAL,
//                     "menuItem": [
//                         {
//                             "menuName": lang.PROCESS,
//                             "ul":       [ {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmInventoryMaster998'),
//                                         "name":       lang.INVENTORY_MASTER,
//                                         "url":        "app.inventorymaster.inventorymasterlist",
//                                         "parentName": "app.inventorymaster",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TCMfrmInventoryMaster998 ? this.userData.menuAccessMap.TCMfrmInventoryMaster998.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmTransactionIn998'),
//                                         "name":       lang.TRANSACTION_IN,
//                                         "url":        "app.tcmtransactionin",
//                                         "parentName": "app.tcmtransactionin",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmTransactionIn998')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmTransactionOut998'),
//                                         "name":       lang.TRANSACTION_OUT,
//                                         "url":        "app.tcmtransactionout",
//                                         "parentName": "app.tcmtransactionout",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmTransactionOut998')
//                                     },

//                                 ]
//                             } ]
//                         }
//                     ]
//                 }
//             }
//             : {
//                 "megaMenu": {
//                     "heading":  lang.TEMPERATURE_CONTROLLED_MATERIAL,
//                     "menuItem": [
//                         {
//                             "menuName": lang.PROCESS,
//                             "ul":       [ {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmInventoryMaster998'),
//                                         "name":       lang.INVENTORY_MASTER,
//                                         "url":        "app.inventorymaster.inventorymasterlist",
//                                         "parentName": "app.inventorymaster",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TCMfrmInventoryMaster998 ? this.userData.menuAccessMap.TCMfrmInventoryMaster998.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmMaterialAllocation998'),
//                                         "name":       lang.MATERIAL_ALLOCATION,
//                                         "url":        'app.materialallocation',
//                                         "parentName": "app.materialallocation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TCMfrmMaterialAllocation998 ? this.userData.menuAccessMap.TCMfrmMaterialAllocation998.accessType : "N"

//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmTransactionIn998'),
//                                         "name":       lang.TRANSACTION_IN,
//                                         "url":        "app.tcmtransactionin",
//                                         "parentName": "app.tcmtransactionin",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmTransactionIn998')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmTransactionOut998'),
//                                         "name":       lang.TRANSACTION_OUT,
//                                         "url":        "app.tcmtransactionout",
//                                         "parentName": "app.tcmtransactionout",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmTransactionOut998')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmViewAllocations998'),
//                                         "name":       lang.VIEW_ALLOCATIONS,
//                                         "url":        "app.viewallocations.viewallocationslist",
//                                         "parentName": "app.viewallocations",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmViewAllocations998')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmViewTransactions998'),
//                                         "name":       lang.VIEW_TRANSACTIONS,
//                                         "url":        "app.viewtransactions.viewtransactionslist",
//                                         "parentName": "app.viewtransactions",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmViewTransactions998')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmWorkOrderRelation998'),
//                                         "name":       lang.WORK_ORDER_RELATION,
//                                         "url":        "app.tcmworkorderrelation.tcmworkorderrelationlist",
//                                         "parentName": "app.tcmworkorderrelation",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmWorkOrderRelation998')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmHostInventory998'),
//                                         "name":       lang.HOST_INVENTORY,
//                                         "url":        "app.tcmhostinventory.tcmhostinventorylist",
//                                         "parentName": "app.tcmhostinventory",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmHostInventory998')
//                                     },

//                                 ]
//                             } ]
//                         },
//                         /*{
//                         "menuName": lang.REPORTS
//                     },*/
//                         {
//                             "menuName": lang.CODE_MAINTENANCE,
//                             "ul":       [ {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmAllocationStatus1007'),
//                                         "name":       lang.ALLOCATION_STATUS,
//                                         "url":        "app.codemaintenance.allocationstatus.allocationstatuslist",
//                                         "parentName": "app.codemaintenance.allocationstatus",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmAllocationStatus1007')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmInventoryStatus1007'),
//                                         "name":       lang.INVENTORY_STATUS,
//                                         "url":        "app.codemaintenance.inventorystatus.inventorystatuslist",
//                                         "parentName": "app.codemaintenance.inventorystatus",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmInventoryStatus1007')
//                                     },

//                                 ]
//                             } ]
//                         },
//                         {
//                             "menuName": lang.SET_UP,
//                             "ul":       [ {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmIMSetup1010'),
//                                         "name":       lang.TCM_PARAMETERS,
//                                         "url":        "app.imsetup.revisionhistory",
//                                         "parentName": "app.imsetup",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmIMSetup1010')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TCMfrmNotificationTemplate1010'),
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.tcmnotificationtemplate",
//                                         "parentName": "app.tcmnotificationtemplate",
//                                         "accessType": this.getUserAccessTypeValue('TCMfrmNotificationTemplate1010')
//                                     }
//                                 ]
//                             } ]
//                         }
//                     ]
//                 }
//             };

//         return megaMenu;
//     }

//     getInProcessInspection(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.INPROCESS_INSPECTION,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [ {
//                             "li": [
//                                 {
//                                     "isVisible":  this.userCanViewPage('IPfrmIpInspect4') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                     "name":       lang.IN_PROCESS_INSPECTION,
//                                     "url":        "app.ipinspect.ipinspectlist",
//                                     "parentName": "app.ipinspect",
//                                     "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpInspect4 ? this.userData.menuAccessMap.IPfrmIpInspect4.accessType : "N"
//                                 },
//                                 {
//                                     "isVisible":  this.userCanViewPage('IPfrmIpCharacteristicManagement4'),
//                                     "name":       lang.CHARACTERISTIC_MANAGEMENT,
//                                     "url":        "app.charmanagement.charmanagementquery",
//                                     "parentName": "app.charmanagement",
//                                     "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpCharacteristicManagement4 ? this.userData.menuAccessMap.IPfrmIpCharacteristicManagement4.accessType : "N",
//                                     "module":     "IP"
//                                 }
//                             ]
//                         } ]

//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [ {
//                             "li": [
//                                 {
//                                     "isVisible":  this.userCanViewPage("IPfrmIpFirstArticleRpt1092"),
//                                     "name":       lang.FIRST_ARTICLE_INSPECTION,
//                                     "url":        "app.ipfai",
//                                     "parentName": "app.ipfai",
//                                     "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpFirstArticleRpt1092 ? this.userData.menuAccessMap.IPfrmIpFirstArticleRpt1092.accessType : "N"
//                                 },
//                                 {
//                                     "isVisible":  this.userCanViewPage("IPfrmIpFirstPassYieldRpt1092") && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                     "name":       lang.FIRST_PASS_YIELD,
//                                     "url":        "app.firstpassyield",
//                                     "parentName": "app.firstpassyield",
//                                     "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpFirstPassYieldRpt1092 ? this.userData.menuAccessMap.IPfrmIpFirstPassYieldRpt1092.accessType : "N"
//                                 },
//                                 {
//                                     "isVisible":  this.userCanViewPage('IPfrmIpLotCertificationLetterRpt1092') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                     "name":       lang.LOT_CERTIFICATION_LETTER,
//                                     "url":        "app.iplotcertificationletter",
//                                     "parentName": "app.iplotcertificationletter",
//                                     "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpLotCertificationLetterRpt1092 ? this.userData.menuAccessMap.IPfrmIpLotCertificationLetterRpt1092.accessType : "N"
//                                 }
//                             ]
//                         } ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE
//                             },
//                             {
//                                 "name": lang.GENERAL,

//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpCommodityToCriteria121'),
//                                         "name":       lang.COMMODITY_TO_COMMON_RELATION,
//                                         "url":        "app.ipcommoditytocommonrelation.commoditytocommonquery",
//                                         "parentName": "app.ipcommoditytocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpCommodityToCriteria121 ? this.userData.menuAccessMap.IPfrmIpCommodityToCriteria121.accessType : "N",
//                                         "module":     "IP"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpCommCrit121'),
//                                         "name":       lang.COMMON_CRITERIA,
//                                         "url":        "app.ipcommoncriteria.ipcommoncriteriaquery",
//                                         "parentName": "app.ipcommoncriteria",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpCommCrit121 ? this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType : "N",
//                                         "module":     "IP"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpDefaultCriteria121'),
//                                         "name":       lang.DEFAULT_CRITERIA,
//                                         "url":        "app.ipdefaultcriteria",
//                                         "parentName": "app.ipdefaultcriteria",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpDefaultCriteria121 ? this.userData.menuAccessMap.IPfrmIpDefaultCriteria121.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpFirstReceipt121'),
//                                         "name":       lang.FAI_INSPECT,
//                                         "url":        "app.fai.faiquery",
//                                         "parentName": "app.fai",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpFirstReceipt121 ? this.userData.menuAccessMap.IPfrmIpFirstReceipt121.accessType : "N"
//                                     },
//                                     // Work in progress not functional yet
//                                     // {
//                                     //     "isVisible": this.userCanViewPage('IPfrmIpRecord121'),
//                                     //     "name": lang.INPROCESS_INSPECTION_MAINTENANCE,
//                                     //     "url": "app.ipmaintenance.ipmaintenancelist",
//                                     //     "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpRecord121 ? this.userData.menuAccessMap.IPfrmIpRecord121.accessType : "N"
//                                     // },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIPCurrAutoLevel121'),
//                                         "name":       lang.IP_MASTER_RELATION,
//                                         "url":        "app.ipmasterrelation.ipmasterrelationquery",
//                                         "parentName": "app.ipmasterrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIPCurrAutoLevel121 ? this.userData.menuAccessMap.IPfrmIPCurrAutoLevel121.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpRecord121') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.INPROCESS_INSPECTION_MAINTENANCE,
//                                         "url":        "app.ipmain.ipmainlist",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpRecord121 ? this.userData.menuAccessMap.IPfrmIpRecord121.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpOperationToCrit121'),
//                                         "name":       lang.OPERATION_COMMON_RELATION,
//                                         "url":        "app.operationtocommonrelation.operationtocommonquery",
//                                         "parentName": "app.operationtocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpOperationToCrit121 ? this.userData.menuAccessMap.IPfrmIpOperationToCrit121.accessType : "N",
//                                         "module":     "IP"

//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpPgrpToCrit121'),
//                                         "name":       lang.PART_GROUP_TO_COMMON_RELATION,
//                                         "url":        "app.partgrouptocommonrelation.partgrouptocommonquery",
//                                         "parentName": "app.partgrouptocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpPgrpToCrit121 ? this.userData.menuAccessMap.IPfrmIpPgrpToCrit121.accessType : "N",
//                                         "module":     "IP"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpProcessToCrit121'),
//                                         "name":       lang.PROCESS_TO_COMMON_RELATION,
//                                         "url":        "app.processtocommonrelation.processtocommonrelationquery",
//                                         "parentName": "app.processtocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpProcessToCrit121 ? this.userData.menuAccessMap.IPfrmIpProcessToCrit121.accessType : "N",
//                                         "module":     "IP"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpCriteria121'),
//                                         "name":       lang.SPECIFIC_CRITERIA,
//                                         "url":        "app.specificcriteria.specificcriteriaquery",
//                                         "parentName": "app.specificcriteria",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpCriteria121 ? this.userData.menuAccessMap.IPfrmIpCriteria121.accessType : "N",
//                                         "module":     "IP"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('IPfrmIpSkipLot121'),
//                                         "name":       lang.SKIP_LOT,
//                                         "url":        "app.ipskiplot.ipskiplotquery",
//                                         "parentName": "app.ipskiplot",
//                                         "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpSkipLot121 ? this.userData.menuAccessMap.IPfrmIpSkipLot121.accessType : "N"
//                                     },
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [ {
//                             // "name": lang.IP_GLOBAL_SETUP_PARAMS,
//                             "li": [ {
//                                 "isVisible":  this.userCanViewPage('IPfrmIpSetup478') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.IP_GLOBAL_SETUP_PARAMS,
//                                 "url":        "app.ipglobalparams.ipglobalparamshistory",
//                                 "parentName": "app.ipglobalparams",
//                                 "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpSetup478 ? this.userData.menuAccessMap.IPfrmIpSetup478.accessType : "N"
//                             },
//                             {
//                                 "isVisible":  this.userCanViewPage('IPfrmIpType478') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":       lang.IP_TYPE_PARAMS,
//                                 "url":        "app.iptypeparams.iptypeparamslist",
//                                 "parentName": "app.iptypeparams",
//                                 "accessType": this.userData && this.userData.menuAccessMap.IPfrmIpType478 ? this.userData.menuAccessMap.IPfrmIpType478.accessType : "N"
//                             }, ]
//                         } ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getDocumentManagement(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.DOCUMENT_MANAGEMENT,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmDmProcess646'),
//                                         "name":       lang.DOCUMENT_MANAGEMENT,
//                                         "url":        "app.documentmanagement.dmprocess.dmlist",
//                                         "parentName": "app.documentmanagement.dmprocess",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmDmProcess646 ? this.userData.menuAccessMap.DMfrmDmProcess646.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmDMSessionVars646'),
//                                         "name":       lang.SESSION_VARIABLES,
//                                         "url":        "app.documentmanagement.sessionvariables",
//                                         "parentName": "app.documentmanagement.sessionvariables",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmDMSessionVars646 ? this.userData.menuAccessMap.DMfrmDMSessionVars646.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     // TO DO
//                     // {
//                     //     "menuName": lang.REPORTS
//                     // },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmDmCategoryCode649'),
//                                         "name":       lang.DM_CATEGORY,
//                                         "url":        "app.dmcategory.dmcategoryquery",
//                                         "parentName": "app.dmcategory",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmDmCategoryCode649 ? this.userData.menuAccessMap.DMfrmDmCategoryCode649.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmGKeyword649'),
//                                         "name":       lang.KEYWORD,
//                                         "url":        "app.keyword.keywordquery",
//                                         "parentName": "app.keyword",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmGKeyword649 ? this.userData.menuAccessMap.DMfrmGKeyword649.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGTaskCodes953'),
//                                         "name":       lang.TASK_CODE,
//                                         "url":        "app.codemaintenance.mdtaskcode.mdtaskcodequery",
//                                         "parentName": "app.codemaintenance.mdtaskcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGTaskCodes953 ? this.userData.menuAccessMap.MDfrmGTaskCodes953.accessType : "N",
//                                         "module":     "DM"
//                                     },
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmDepartmentToApproval657'),
//                                         "name":       lang.DEPARTMENT_TO_APPROVAL_RELATION,
//                                         "url":        "app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationquery",
//                                         "parentName": "app.dmdepartmenttoapprovalrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmDepartmentToApproval657 ? this.userData.menuAccessMap.DMfrmDepartmentToApproval657.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmDmEscalation657'),
//                                         "name":       lang.DM_ESCALATION,
//                                         "url":        "app.dmescalation.dmescalationquery",
//                                         "parentName": "app.dmescalation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmDmEscalation657 ? this.userData.menuAccessMap.DMfrmDmEscalation657.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmDmVoid657'),
//                                         "name":       lang.DM_VOID_DOCUMENT,
//                                         "url":        "app.dmvoiddocument.dmvoiddocumentquery",
//                                         "parentName": "app.dmvoiddocument",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmDmVoid657 ? this.userData.menuAccessMap.DMfrmDmVoid657.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmGTaskPlanTemplates657'),
//                                         "name":       lang.TASK_PLAN_TEMPLATE,
//                                         "url":        "app.dmtaskplantemplate.dmtaskplantemplatequery",
//                                         "parentName": "app.dmtaskplantemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmGTaskPlanTemplates657 ? this.userData.menuAccessMap.DMfrmGTaskPlanTemplates657.accessType : "N",
//                                         "module":     "DM"
//                                     },
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [
//                             {
//                                 //"name": lang.CODE_MAINTENANCE,
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmDmType651'),
//                                         "name":       lang.DM_TYPE,
//                                         "url":        "app.dmtype.dmtypelist",
//                                         "parentName": "app.dmtype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmDmType651 ? this.userData.menuAccessMap.DMfrmDmType651.accessType : "N"

//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmDMRptSetup651'),
//                                         "name":       lang.HEADER_PAGE_SETUP,
//                                         "url":        "app.dmheaderpage.dmheaderpagelist",
//                                         "parentName": "app.dmheaderpage",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmDMRptSetup651 ? this.userData.menuAccessMap.DMfrmDMRptSetup651.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('DMfrmNotificationTemplate651'),
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.dmnotificationtemplate",
//                                         "parentName": "app.dmnotificationtemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.DMfrmNotificationTemplate651 ? this.userData.menuAccessMap.DMfrmNotificationTemplate651.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]

//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getStatisticalProcessControl(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.STATISTICAL_PROCESS_CONTROL,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SPCfrmSpcPastResults302') && this.userData.businessUnitObj.buIsMasterBu === 'F',
//                                         "name":       lang.SPC_PAST_RESULTS,
//                                         "url":        "app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery",
//                                         "parentName": "app.statisticalprocesscontrol.spcpastresults",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SPCfrmSpcPastResults302 ? (this.userData.businessUnitObj.buIsMasterBu === 'F' ? this.userData.menuAccessMap.SPCfrmSpcPastResults302.accessType : "N") : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     // {
//                     //     "menuName": lang.REPORTS
//                     // },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             // {
//                             //     "name": lang.CODE_MAINTENANCE,
//                             //     "li":   [

//                             //     ]
//                             // },
//                             // {
//                             //     "name": lang.GENERAL
//                             // },
//                             {
//                                 "name": lang.MODULE_SETUP,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SPCfrmSpcSetup481'),
//                                         "name":       lang.SPC_PARAMETERS,
//                                         "url":        "app.statisticalprocesscontrol.spcparameters.spcparametersrevisionhistory",
//                                         "parentName": "app.statisticalprocesscontrol.spcparameters",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SPCfrmSpcSetup481 ? this.userData.menuAccessMap.SPCfrmSpcSetup481.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getTrainingManagement(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.TRAINING_MANAGEMENT,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMClassSchedule571') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.CLASS_SCHEDULING,
//                                         "url":        "app.trainingmanagement.tmclassscheduling.classschedulinglist",
//                                         "parentName": "app.trainingmanagement.tmclassscheduling",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMClassSchedule571 ? this.userData.menuAccessMap.TMfrmTMClassSchedule571.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMPersonnelMaster571'),
//                                         "name":       lang.PERSONNEL_MASTER,
//                                         "url":        "app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist",
//                                         "parentName": "app.trainingmanagement.tmpersonnelmaster",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMPersonnelMaster571 ? this.userData.menuAccessMap.TMfrmTMPersonnelMaster571.accessType : "N",
//                                         "module":     "TM"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmGEmpToInspSkills571'),
//                                         "name":       lang.PERSONNEL_TO_SKILL_RELATION,
//                                         "url":        "app.trainingmanagement.tmpersonneltoskillrelation.tmpersonneltoskillrelationlist",
//                                         "parentName": "app.trainingmanagement.tmpersonneltoskillrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmGEmpToInspSkills571 ? this.userData.menuAccessMap.TMfrmGEmpToInspSkills571.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmGInspSkillLevel571'),
//                                         "name":       lang.SKILL_LEVEL,
//                                         "url":        "app.trainingmanagement.tmskilllevel.tmskilllevelquery",
//                                         "parentName": "app.trainingmanagement.tmskilllevel",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmGInspSkillLevel571 ? this.userData.menuAccessMap.TMfrmGInspSkillLevel571.accessType : "N"
//                                     },

//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMSkillExpirationRPT573') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SKILLS_EXPIRATION,
//                                         "url":        "app.trainingmanagement.tmreports.skillsexpiration",
//                                         "parentName": "app.trainingmanagement.tmreports",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMSkillExpirationRPT573 ? this.userData.menuAccessMap.TMfrmTMSkillExpirationRPT573.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMSkillLevelByEmpRpt573') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.SKILL_LEVEL_BY_PERSONNEL,
//                                         "url":        "app.trainingmanagement.tmreports.skilllevelbypersonnel",
//                                         "parentName": "app.trainingmanagement.tmreports",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMSkillLevelByEmpRpt573 ? this.userData.menuAccessMap.TMfrmTMSkillLevelByEmpRpt573.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMCourseTemplate598') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.COURSE_TEMPLATE,
//                                         "url":        "app.tmcoursetemplate.tmcoursetemplatelist",
//                                         "parentName": "app.tmcoursetemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMCourseTemplate598 ? this.userData.menuAccessMap.TMfrmTMCourseTemplate598.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTmEscalation598'),
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.tmescalation.tmescalationquery",
//                                         "parentName": "app.tmescalation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTmEscalation598 ? this.userData.menuAccessMap.TMfrmTmEscalation598.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMJobToSkills598'),
//                                         "name":       lang.JOB_TO_SKILLS_RELATION,
//                                         "url":        "app.trainingmanagement.tmjobtoskill.tmjobtoskillquery",
//                                         "parentName": "app.trainingmanagement.tmjobtoskill",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMJobToSkills598 ? this.userData.menuAccessMap.TMfrmTMJobToSkills598.accessType : "N"
//                                     },

//                                 ]
//                             },
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMJobCode575'),
//                                         "name":       lang.JOB_CODE,
//                                         "url":        "app.trainingmanagement.tmjobtype.tmjobtypequery",
//                                         "parentName": "app.trainingmanagement.tmjobtype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMJobCode575 ? this.userData.menuAccessMap.TMfrmTMJobCode575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMPersonnelClass575'),
//                                         "name":       lang.PERSONNEL_CLASS,
//                                         "url":        "app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery",
//                                         "parentName": "app.trainingmanagement.tmpersonnelclass",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMPersonnelClass575 ? this.userData.menuAccessMap.TMfrmTMPersonnelClass575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMPersonnelType575'),
//                                         "name":       lang.PERSONNEL_TYPE,
//                                         "url":        "app.trainingmanagement.tmpersonneltype.tmpersonneltypequery",
//                                         "parentName": "app.trainingmanagement.tmpersonneltype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMPersonnelType575 ? this.userData.menuAccessMap.TMfrmTMPersonnelType575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmGInspSkillClass575'),
//                                         "name":       lang.SKILL_CLASSIFICATION,
//                                         "url":        "app.codemaintenance.tmskillclassification.tmskillclassificationquery",
//                                         "parentName": "app.codemaintenance.tmskillclassification",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmGInspSkillClass575 ? this.userData.menuAccessMap.TMfrmGInspSkillClass575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMSurveyFrequency575'),
//                                         "name":       lang.SURVEY_FOLLOWUP_FREQUENCY,
//                                         "url":        "app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqquery",
//                                         "parentName": "app.codemaintenance.tmsurveyfollowupfreq",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMSurveyFrequency575 ? this.userData.menuAccessMap.TMfrmTMSurveyFrequency575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMTrainingMethod575'),
//                                         "name":       lang.TRAINING_METHOD,
//                                         "url":        "app.codemaintenance.tmtrainingmethod.tmtrainingmethodquery",
//                                         "parentName": "app.codemaintenance.tmtrainingmethod",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMTrainingMethod575 ? this.userData.menuAccessMap.TMfrmTMTrainingMethod575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMRoomSetup575'),
//                                         "name":       lang.TRAINING_ROOM_SETUP,
//                                         "url":        "app.codemaintenance.tmroomsetup.tmroomsetupquery",
//                                         "parentName": "app.codemaintenance.tmroomsetup",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMRoomSetup575 ? this.userData.menuAccessMap.TMfrmTMRoomSetup575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMTrainingType575'),
//                                         "name":       lang.TRAINING_TYPE,
//                                         "url":        "app.codemaintenance.tmtrainingtype.tmtrainingtypequery",
//                                         "parentName": "app.codemaintenance.tmtrainingtype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMTrainingType575 ? this.userData.menuAccessMap.TMfrmTMTrainingType575.accessType : "N"
//                                     },
//                                 ]
//                             },
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMSetup577'),
//                                         "name":       lang.TM_PARAMETERS,
//                                         "url":        "app.trainingmanagement.tmsetup.tmsetuplist",
//                                         "parentName": "app.trainingmanagement.tmsetup",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMSetup577 ? this.userData.menuAccessMap.TMfrmTMSetup577.accessType : "N",
//                                         "module":     "TM"
//                                     },
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getSupplierManagement(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.SUPPLIER_MANAGEMENT,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSRBidCalc3'),
//                                         "name":       lang.BID_CALCULATOR,
//                                         "url":        "app.suppliermanagement.bidcalculator",
//                                         "parentName": "app.suppliermanagement.bidcalculator",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSRBidCalc3 ? this.userData.menuAccessMap.SRfrmSRBidCalc3.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSRMonthlyLetter35'),
//                                         "name":       lang.LETTER_DISTRIBUTION,
//                                         "url":        "app.suppliermanagement.letterdistribution.letterdistributionquery",
//                                         "parentName": "app.suppliermanagement.letterdistribution",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSRMonthlyLetter35 ? this.userData.menuAccessMap.SRfrmSRMonthlyLetter35.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmCalcRating3'),
//                                         "name":       lang.PROCESS_MONTHLY_RESULTS,
//                                         "url":        "app.processmonthlyresults.receivingdelivery",
//                                         "parentName": "app.processmonthlyresults",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmCalcRating3 ? this.userData.menuAccessMap.SRfrmCalcRating3.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSupplier3'),
//                                         "name":       lang.SM,
//                                         "url":        "app.suppliermaster.supplierquery",
//                                         "parentName": "app.suppliermaster",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSupplier3 ? this.userData.menuAccessMap.SRfrmSupplier3.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSrSupplierRecovery3'),
//                                         "name":       lang.SM_SUPPLIER_RECOVERY,
//                                         "url":        "app.suppliermanagement.supplierrecovery",
//                                         "parentName": "app.suppliermanagement.supplierrecovery",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSrSupplierRecovery3 ? this.userData.menuAccessMap.SRfrmSrSupplierRecovery3.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmViewMonthly3'),
//                                         "name":       lang.VIEW_MONTHLY_RESULTS,
//                                         "url":        "app.suppliermanagement.viewmonthlyresults.vmrquerybuild",
//                                         "parentName": "app.suppliermanagement.viewmonthlyresults",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmViewMonthly3 ? this.userData.menuAccessMap.SRfrmViewMonthly3.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     /*{
//                         "menuName": lang.REPORTS
//                     },*/
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSrPCodeStatus467'),
//                                         "name":       lang.CAPABILITY_CODE,
//                                         "url":        "app.codemaintenance.capabilitycode.capabilitycodequery",
//                                         "parentName": "app.codemaintenance.capabilitycode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSrPCodeStatus467 ? this.userData.menuAccessMap.SRfrmSrPCodeStatus467.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmQualitativeIndicator467'),
//                                         "name":       lang.QUALITATIVE_INDICATOR,
//                                         "url":        "app.codemaintenance.qualitativeindicator.qualitativeindicatorquery",
//                                         "parentName": "app.codemaintenance.qualitativeindicator"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSrVendorType467'),
//                                         "name":       lang.SUPPLIER_TYPE,
//                                         "url":        "app.codemaintenance.suppliertype.suppliertypequery",
//                                         "parentName": "app.codemaintenance.suppliertype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSrVendorType467 ? this.userData.menuAccessMap.SRfrmSrVendorType467.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSrStatus467'),
//                                         "name":       lang.SM_SUPPLIER_STATUS,
//                                         "url":        "app.codemaintenance.supplierstatus.supplierstatusquery",
//                                         "parentName": "app.codemaintenance.supplierstatus",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSrStatus467 ? this.userData.menuAccessMap.SRfrmSrStatus467.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmGApprClass467'),
//                                         "name":       lang.SURVEY_APPROVAL_CLASS,
//                                         "url":        "app.codemaintenance.surveyapproval.surveyapprovalquery",
//                                         "parentName": "app.codemaintenance.surveyapproval",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmGApprClass467 ? this.userData.menuAccessMap.SRfrmGApprClass467.accessType : "N"
//                                     }

//                                 ]
//                             },
//                             /*{
//                                 "name": lang.GENERAL
//                             }*/
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSrSetup468'),
//                                         "name":       lang.SUPPLIER_CATEGORY,
//                                         "url":        "app.suppliercategory",
//                                         "parentName": "app.suppliercategory",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSrSetup468 ? this.userData.menuAccessMap.SRfrmSrSetup468.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SRfrmSrLetterText468'),
//                                         "name":       lang.SUPPLIER_LETTER_TYPE,
//                                         "url":        "app.suppliermanagement.suppliercommadmin.letterlist",
//                                         "parentName": "app.suppliermanagement.suppliercommadmin",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SRfrmSrLetterText468 ? this.userData.menuAccessMap.SRfrmSrLetterText468.accessType : "N"
//                                     }

//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getNonconformance(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.NONCONFORMANCE,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcProcess65') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NONCONFORMANCE,
//                                         "url":        "app.nonconformance.nclist",
//                                         "parentName": "app.nonconformance",
//                                         "accessType": (this.userData.menuAccessMap.NCfrmNcProcess65 ? this.userData.menuAccessMap.NCfrmNcProcess65.accessType : "N")
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcAgingRpt119') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NC_AGING,
//                                         "url":        "app.ncreports.ncreportsaging",
//                                         "parentName": "app.ncreports.ncreportsaging",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcAgingRpt119 ? this.userData.menuAccessMap.NCfrmNcAgingRpt119.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcDailyNcRpt119') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NC_DAILY_ACTIVITY_LOG,
//                                         "url":        "app.ncreports.ncdailyactivitylog",
//                                         "parentName": "app.ncreports.ncdailyactivitylog",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcDailyNcRpt119 ? this.userData.menuAccessMap.NCfrmNcDailyNcRpt119.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcHistoryRpt119') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NC_HISTORY,
//                                         "url":        "app.ncreports.ncreportshistory",
//                                         "parentName": "app.ncreports.ncreportshistory",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcHistoryRpt119 ? this.userData.menuAccessMap.NCfrmNcHistoryRpt119.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcListingRpt119') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NC_LISTING,
//                                         "url":        "app.ncreports.ncreportslisting",
//                                         "parentName": "app.ncreports.ncreportslisting",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcListingRpt119 ? this.userData.menuAccessMap.NCfrmNcListingRpt119.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcParetoRpt119') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NC_PARETO,
//                                         "url":        "app.ncreports.ncreportspareto",
//                                         "parentName": "app.ncreports.ncreportspareto",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcParetoRpt119 ? this.userData.menuAccessMap.NCfrmNcParetoRpt119.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcRelaNcToCaRpt119') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NC_TO_CA_RELATION,
//                                         "url":        "app.ncreports.ncnctocarelation",
//                                         "parentName": "app.ncreports.ncnctocarelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcRelaNcToCaRpt119 ? this.userData.menuAccessMap.NCfrmNcRelaNcToCaRpt119.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcRelaNcToChRpt119') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NC_TO_CH_RELATION,
//                                         "url":        "app.ncreports.ncnctochrelation",
//                                         "parentName": "app.ncreports.ncnctochrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcRelaNcToChRpt119 ? this.userData.menuAccessMap.NCfrmNcRelaNcToChRpt119.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmGblRouterRpt119') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.WORK_ORDER_SPECIFIC_ROUTER,
//                                         "url":        "app.ncreports.ncworkorderspecificrouter",
//                                         "parentName": "app.ncreports.ncworkorderspecificrouter",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmGblRouterRpt119 ? this.userData.menuAccessMap.NCfrmGblRouterRpt119.accessType : "N"
//                                     },
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmGDispCodes188'),
//                                         "name":       lang.DISPOSITION_CODE,
//                                         "url":        "app.codemaintenance.dispositioncode.dispositioncodequery",
//                                         "parentName": "app.codemaintenance.dispositioncode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmGDispCodes188 ? this.userData.menuAccessMap.NCfrmGDispCodes188.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcCloseCmnts188'),
//                                         "name":       lang.STANDARD_CLOSURE,
//                                         "url":        "app.codemaintenance.standardclosure.standardclosurequery",
//                                         "parentName": "app.codemaintenance.standardclosure",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcCloseCmnts188 ? this.userData.menuAccessMap.NCfrmNcCloseCmnts188.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcDispCmnts188'),
//                                         "name":       lang.STANDARD_DISPOSITION,
//                                         "url":        "app.codemaintenance.standarddisposition.standarddispositionquery",
//                                         "parentName": "app.codemaintenance.standarddisposition",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcDispCmnts188 ? this.userData.menuAccessMap.NCfrmNcDispCmnts188.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcTaskCode188'),
//                                         "name":       lang.TASK_CODE,
//                                         "url":        "app.codemaintenance.taskcode.taskcodequery",
//                                         "parentName": "app.codemaintenance.taskcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcTaskCode188 ? this.userData.menuAccessMap.NCfrmNcTaskCode188.accessType : "N"
//                                     },
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcEscalation199') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.ncescalation.ncescalationquery",
//                                         "parentName": "app.ncescalation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcEscalation199 ? this.userData.menuAccessMap.NCfrmNcEscalation199.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmFactoryToDispCmnts199'),
//                                         "name":       lang.FACTORY_DISP_COMMENTS_REL,
//                                         "url":        "app.factorytodispositionrelation.factorytodispositionrelationquery",
//                                         "parentName": "app.factorytodispositionrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmFactoryToDispCmnts199 ? this.userData.menuAccessMap.NCfrmFactoryToDispCmnts199.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcProgramToLogin199') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.PROGRAM_TO_NCR_APPROVAL_REL,
//                                         "url":        "app.programtoncrapprovalrelation.programtoncrapprovalrelationquery",
//                                         "parentName": "app.programtoncrapprovalrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcProgramToLogin199 ? this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcProLog199') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.PROJECT_TO_NCR_APPROVAL_RELATION,
//                                         "url":        "app.projecttoncrapprovalrelation.projecttoncrapprovalrelationquery",
//                                         "parentName": "app.projecttoncrapprovalrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcProLog199 ? this.userData.menuAccessMap.NCfrmNcProLog199.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcTaskPlanTemplates199') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.TASK_PLAN_TEMPLATE,
//                                         "url":        "app.nctaskplantemplate.nctaskplantemplatequery",
//                                         "parentName": "app.nctaskplantemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcTaskPlanTemplates199 ? this.userData.menuAccessMap.NCfrmNcTaskPlanTemplates199.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcVoid199') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.VOID_NONCONFORMANCE,
//                                         "url":        "app.ncvoid.ncvoidquery",
//                                         "parentName": "app.ncvoid",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcVoid199 ? this.userData.menuAccessMap.NCfrmNcVoid199.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcProcessRptSetup372'),
//                                         "name":       lang.NC_PROCESS_REPORT_TYPE,
//                                         "url":        "app.ncprocessreporttype.ncprocessreporttypelist",
//                                         "parentName": "app.ncprocessreporttype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcProcessRptSetup372 ? this.userData.menuAccessMap.NCfrmNcProcessRptSetup372.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNcType372') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NC_TYPE,
//                                         "url":        "app.nctypesetup.nctypesetupnctypelist",
//                                         "parentName": "app.nctypesetup",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNcType372 ? this.userData.menuAccessMap.NCfrmNcType372.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('NCfrmNotificationTemplate372') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.ncnotificationtemplate",
//                                         "parentName": "app.ncnotificationtemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.NCfrmNotificationTemplate372 ? this.userData.menuAccessMap.NCfrmNotificationTemplate372.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getCorrectiveAction(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.CORRECTIVE_ACTION,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaProcess1'),
//                                         "name":       lang.CORRECTIVE_ACTION,
//                                         "url":        "app.correctiveaction.calist",
//                                         "parentName": "app.correctiveaction",
//                                         "accessType": (this.userData.menuAccessMap.CAfrmCaProcess1 ? this.userData.menuAccessMap.CAfrmCaProcess1.accessType : "N")
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaActionPendRpt112'),
//                                         "name":       lang.CA_ACTION_PENDING,
//                                         "url":        "app.careports.careportsactionpending",
//                                         "parentName": "app.careports.careportsactionpending",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaActionPendRpt112 ? this.userData.menuAccessMap.CAfrmCaActionPendRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaAgingRpt112'),
//                                         "name":       lang.CA_AGING,
//                                         "url":        "app.careports.careportsaging",
//                                         "parentName": "app.careports.careportsaging",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaAgingRpt112 ? this.userData.menuAccessMap.CAfrmCaAgingRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaHistoryRpt112'),
//                                         "name":       lang.CA_HISTORY,
//                                         "url":        "app.careports.careportshistory",
//                                         "parentName": "app.careports.careportshistory",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaHistoryRpt112 ? this.userData.menuAccessMap.CAfrmCaHistoryRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaLateNoticeRpt112'),
//                                         "name":       lang.CA_LATE_LETTER,
//                                         "url":        "app.careports.careportslateletter",
//                                         "parentName": "app.careports.careportslateletter",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaLateNoticeRpt112 ? this.userData.menuAccessMap.CAfrmCaLateNoticeRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaListCaRpt112'),
//                                         "name":       lang.CA_LISTING,
//                                         "url":        "app.careports.careportslisting",
//                                         "parentName": "app.careports.careportslisting",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaListCaRpt112 ? this.userData.menuAccessMap.CAfrmCaListCaRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaParetoRpt112'),
//                                         "name":       lang.CA_PARETO,
//                                         "url":        "app.careports.careportspareto",
//                                         "parentName": "app.careports.careportspareto",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaParetoRpt112 ? this.userData.menuAccessMap.CAfrmCaParetoRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaRespPendRpt112'),
//                                         "name":       lang.CA_RESPONSE_PENDING,
//                                         "url":        "app.careports.caresponsepending",
//                                         "parentName": "app.careports.caresponsepending",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaRespPendRpt112 ? this.userData.menuAccessMap.CAfrmCaRespPendRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaRelaCaToAmRpt112'),
//                                         "name":       lang.CA_TO_AM_RELATION,
//                                         "url":        "app.careports.careportstoamrelation",
//                                         "parentName": "app.careports.careportstoamrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaRelaCaToAmRpt112 ? this.userData.menuAccessMap.CAfrmCaRelaCaToAmRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaRelaCaToChRpt112'),
//                                         "name":       lang.CA_TO_CH_RELATION,
//                                         "url":        "app.careports.careportstochrelation",
//                                         "parentName": "app.careports.careportstochrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaRelaCaToChRpt112 ? this.userData.menuAccessMap.CAfrmCaRelaCaToChRpt112.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaRelaCaToNcRpt112'),
//                                         "name":       lang.CA_TO_NC_RELATION,
//                                         "url":        "app.careports.careportstoncrelation",
//                                         "parentName": "app.careports.careportstoncrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaRelaCaToNcRpt112 ? this.userData.menuAccessMap.CAfrmCaRelaCaToNcRpt112.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaHumanFactorCategory168'),
//                                         "name":       lang.HUMAN_FACTORY_CATEGORY,
//                                         "url":        "app.cahumanfactorycategory.cahumanfactorycategoryquery",
//                                         "parentName": "app.cahumanfactorycategory",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaHumanFactorCategory168 ? this.userData.menuAccessMap.CAfrmCaHumanFactorCategory168.accessType : "N"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaEscalation160'),
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.caescalation.caescalationquery",
//                                         "parentName": "app.caescalation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaEscalation160 ? this.userData.menuAccessMap.CAfrmCaEscalation160.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaTaskPlanTemplates160'),
//                                         "name":       lang.TASK_PLAN_TEMPLATE,
//                                         "url":        "app.cataskplantemplate.cataskplantemplatequery",
//                                         "parentName": "app.cataskplantemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaTaskPlanTemplates160 ? this.userData.menuAccessMap.CAfrmCaTaskPlanTemplates160.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaVoid160'),
//                                         "name":       lang.VOID_CORRECTIVE_ACTION,
//                                         "url":        "app.cavoid.cavoidquery",
//                                         "parentName": "app.cavoid",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaVoid160 ? this.userData.menuAccessMap.CAfrmCaVoid160.accessType : "N"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.MODULE_SETUP,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaLetter416'),
//                                         "name":       lang.CA_LETTER,
//                                         "url":        "app.caletter",
//                                         "parentName": "app.caletter",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaLetter416 ? this.userData.menuAccessMap.CAfrmCaLetter416.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaProcessReport416'),
//                                         "name":       lang.CA_PROCESS_REPORT_TYPE,
//                                         "url":        "app.caprocessreporttype.caprocessreporttypelist",
//                                         "parentName": "app.caprocessreporttype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaProcessReport416 ? this.userData.menuAccessMap.CAfrmCaProcessReport416.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmCaType416'),
//                                         "name":       lang.CA_TYPE,
//                                         "url":        "app.catype.catypelist",
//                                         "parentName": "app.catype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmCaType416 ? this.userData.menuAccessMap.CAfrmCaType416.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CAfrmNotificationTemplate416'),
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.canotificationtemplate",
//                                         "parentName": "app.canotificationtemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CAfrmNotificationTemplate416 ? this.userData.menuAccessMap.CAfrmNotificationTemplate416.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getFailureModeEffects(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.FAILURE_MODE_EFFECTS,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('FMEfrmFmeProcess1098'),
//                                         "name":       lang.FAILURE_MODE_EFFECTS,
//                                         "url":        "app.failuremodeeffects.fmelist",
//                                         "parentName": "app.failuremodeeffects",
//                                         "accessType": this.userData && this.userData.menuAccessMap.FMEfrmFmeProcess1098 ? this.userData.menuAccessMap.FMEfrmFmeProcess1098.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmFmeTracking'),
//                                         "name":       lang.FME_TRACKING,
//                                         "url":        "app.fmereports.fmetrackingreport",
//                                         "parentName": "app.fmereports",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmFmeTracking')
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmGCategoryCode'),
//                                         "name":       lang.CATEGORY_CODE,
//                                         "url":        "app.codemaintenance.mdcategorycode.mdcategorycodequery",
//                                         "parentName": "app.codemaintenance.mdcategorycode",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmGCategoryCode')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmFmeDetectionControl'),
//                                         "name":       lang.DETECTION_CONTROL,
//                                         "url":        "app.codemaintenance.detectioncontrol.detectioncontrolquery",
//                                         "parentName": "app.codemaintenance.detectioncontrol",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmFmeDetectionControl')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmFmeFailureMode'),
//                                         "name":       lang.FAILURE_MODE,
//                                         "url":        "app.codemaintenance.failuremode.failuremodequery",
//                                         "parentName": "app.codemaintenance.failuremode",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmFmeFailureMode')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmFmePreventionControl'),
//                                         "name":       lang.PREVENTION_CONTROL,
//                                         "url":        "app.codemaintenance.preventioncontrol.preventioncontrolquery",
//                                         "parentName": "app.codemaintenance.preventioncontrol",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmFmePreventionControl')
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmFmeEscalation'),
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.fmeescalation.fmeescalationquery",
//                                         "parentName": "app.fmeescalation",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmFmeEscalation')

//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmFmeVoid'),
//                                         "name":       lang.VOID_FME,
//                                         "url":        "app.fmevoid.fmevoidquery",
//                                         "parentName": "app.fmevoid",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmFmeVoid')
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.MODULE_SETUP,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmFmeProcessReportType'),
//                                         "name":       lang.FME_PROCESS_REPORT_TYPE,
//                                         "url":        "app.fmeprocessreporttype.fmeprocessreporttypelist",
//                                         "parentName": "app.fmeprocessreporttype",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmFmeProcessReportType')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('FMEfrmFmeType'),
//                                         "name":       lang.FME_TYPE,
//                                         "url":        "app.fmetype.fmetypelist",
//                                         "parentName": "app.fmetype",
//                                         "accessType": this.getMenuAccessMatch('FMEfrmFmeType')
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getRiskManagement(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.RISK_MANAGEMENT,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPageMatch('RSKfrmRskProcess1114'),
//                                         "name":       lang.RISK_MANAGEMENT,
//                                         "url":        "app.riskmanagement.rsklist",
//                                         "parentName": "app.riskmanagement",
//                                         "accessType": this.userData && this.userData.menuAccessMap.RSKfrmRskProcess1114 ? this.userData.menuAccessMap.RSKfrmRskProcess1114.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('RSKfrmRiskTracking1116'),
//                                         "name":       lang.RISK_TRACKING,
//                                         "url":        "app.rskreports.rsktrackingreport",
//                                         "parentName": "app.rskreports",
//                                         "accessType": this.userData && this.userData.menuAccessMap.RSKfrmRiskTracking1116 ? this.userData.menuAccessMap.RSKfrmRiskTracking1116.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('RSKfrmRskPotentialAreasOfImpact1119'),
//                                         "name":       lang.POTENTIAL_AREAS_OF_IMPACT,
//                                         "url":        "app.codemaintenance.potentialareasofimpact.potentialareasofimpactquery",
//                                         "parentName": "app.codemaintenance.potentialareasofimpact",
//                                         "accessType": this.userData && this.userData.menuAccessMap.RSKfrmRskPotentialAreasOfImpact1119 ? this.userData.menuAccessMap.RSKfrmRskPotentialAreasOfImpact1119.accessType : "N"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('RSKfrmRskEscalation1121'),
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.rskescalation.rskescalationquery",
//                                         "parentName": "app.rskescalation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.RSKfrmRskEscalation1121 ? this.userData.menuAccessMap.RSKfrmRskEscalation1121.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('RSKfrmRskVoid1121'),
//                                         "name":       lang.VOID_RSK,
//                                         "url":        "app.rskvoid.rskvoidquery",
//                                         "parentName": "app.rskvoid",
//                                         "accessType": this.userData && this.userData.menuAccessMap.RSKfrmRskVoid1121 ? this.userData.menuAccessMap.RSKfrmRskVoid1121.accessType : "N"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.MODULE_SETUP,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('RSKfrmRskProcessReportType1124'),
//                                         "name":       lang.RSK_PROCESS_REPORT_TYPE,
//                                         "url":        "app.rskprocessreporttype.rskprocessreporttypelist",
//                                         "parentName": "app.rskprocessreporttype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.RSKfrmRskProcessReportType1124 ? this.userData.menuAccessMap.RSKfrmRskProcessReportType1124.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('RSKfrmRskType1124'),
//                                         "name":       lang.RSK_TYPE,
//                                         "url":        "app.rsktype.rsktypelist",
//                                         "parentName": "app.rsktype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.RSKfrmRskType1124 ? this.userData.menuAccessMap.RSKfrmRskType1124.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getGageTool(lang, isFromFav = false) {
//         //console.log("getGageTool "+JSON.stringify(lang));
//         let menuItemArr = [];
//         if (this.userData.businessUnitObj.buIsMasterBu != 'T' && this.userData.gtData) {
//             menuItemArr.push({
//                 "menuName": lang.PROCESS,
//                 "ul":       [
//                     {
//                         "li": [
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtMassInventoryUpdate233'),
//                                 "name":         lang.ASSET_INVENTORY,
//                                 "url":          "app.assetinventory.assetinventoryquery", // app.gageandtool.gtprocess
//                                 "parentName":   "app.gtprocess",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtMassInventoryUpdate233 ? this.userData.gtData.gtAccessMap.GTfrmGtMassInventoryUpdate233.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtMassInventoryUpdate233'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtRepair233'),
//                                 "name":         lang.ASSET_REPAIR,
//                                 "url":          "app.assetrepair.assetrepairquery", // app.gageandtool.gtprocess
//                                 "parentName":   "app.assetrepair",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtRepair233 ? this.userData.gtData.gtAccessMap.GTfrmGtRepair233.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtRepair233'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmViewToolGTTransactions233'),
//                                 "name":         lang.ASSET_TRANSACTION,
//                                 "url":          "app.assettransaction.assettransactiongridview", // app.gageandtool.gtprocess app.gageandtool.gtprocess
//                                 "parentName":   "app.assettransaction",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmViewToolGTTransactions233 ? this.userData.gtData.gtAccessMap.GTfrmViewToolGTTransactions233.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmViewToolGTTransactions233'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmConsumableTransaction231') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                 "name":         lang.CONSUMABLE_TRANSACTION,
//                                 "url":          "app.consumabletransaction.outtransaction",
//                                 "parentName":   "app.consumabletransaction",
//                                 "accessType":   this.userData && this.userData.menuAccessMap.GTfrmConsumableTransaction231 ? this.userData.menuAccessMap.GTfrmConsumableTransaction231.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmConsumableTransaction231'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGageRRAnalysis231'),
//                                 "name":         lang.GAGE_R_R_ANALYSIS,
//                                 "url":          "app.gagerr.gagerrquery",
//                                 "parentName":   "app.gagerr",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGageRRAnalysis231 ? this.userData.gtData.gtAccessMap.GTfrmGageRRAnalysis231.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGageRRAnalysis231'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtMaintBase231'),
//                                 "name":         lang.GT_MASTER,
//                                 "url":          "app.gtmaster.gtmastergridview", // app.gageandtool.gtprocess
//                                 "parentName":   "app.gtmaster",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtMaintBase231 ? this.userData.gtData.gtAccessMap.GTfrmGtMaintBase231.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtMaintBase231'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGTCalibration231'),
//                                 "name":         lang.GT_PROCESS,
//                                 "url":          "app.gtprocess.gtprocesslist", // app.gageandtool.gtprocess
//                                 "parentName":   "app.gtprocess",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGTCalibration231 ? this.userData.gtData.gtAccessMap.GTfrmGTCalibration231.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGTCalibration231'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtIssuedToUpdate233'),
//                                 "name":         lang.ISSUED_TO_UPDATE,
//                                 "url":          "app.issuedtoupdate", // app.gageandtool.gtprocess
//                                 "parentName":   "app.issuedtoupdate",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtIssuedToUpdate233 ? this.userData.gtData.gtAccessMap.GTfrmGtIssuedToUpdate233.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtIssuedToUpdate233'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtRecordToolUsage233'),
//                                 "name":         lang.RECORD_TOOL_USAGE,
//                                 "url":          "app.recordtoolusage", // app.gageandtool.gtprocess
//                                 "parentName":   "app.recordtoolusage",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtRecordToolUsage233 ? this.userData.gtData.gtAccessMap.GTfrmGtRecordToolUsage233.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtRecordToolUsage233'
//                             },
//                             {
//                                 "isVisible": this.userCanEditPageForGt('GTfrmCheckOutCustomer233')
//                                     || this.userCanEditPageForGt('GTfrmCheckOutEmp233')
//                                     || this.userCanEditPageForGt('GTfrmCheckOutSupplier233')
//                                     || this.userCanEditPageForGt('GTfrmTransferOutEmp233'), //this.userCanViewPageForGt('GTfrmTransferOutEmp233'),
//                                 "name":       lang.TRANSACTION_OUT,
//                                 "url":        "app.gtcheckouttransaction.outbyemployee", // app.gageandtool.gtprocess app.gageandtool.gtprocess
//                                 "parentName": "app.gtcheckouttransaction",
//                                 "accessType": !this.userData.gtData.gtAccessMap && isFromFav ? "E" :
//                                     (this.userCanEditPageForGt('GTfrmCheckOutCustomer233') ||
//                                      this.userCanEditPageForGt('GTfrmCheckOutEmp233') ||
//                                      this.userCanEditPageForGt('GTfrmCheckOutSupplier233') ||
//                                      this.userCanEditPageForGt('GTfrmTransferOutEmp233')) ? "E" : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmCheckOut'
//                             },
//                             {
//                                 "isVisible": this.userCanEditPageForGt('GTfrmCheckInCustomer233')
//                                     || this.userCanEditPageForGt('GTfrmCheckInEmp233')
//                                     || this.userCanEditPageForGt('GTfrmCheckInSupplier233')
//                                     || this.userCanEditPageForGt('GTfrmTransferInEmp233'),
//                                 "name":       lang.TRANSACTION_IN,
//                                 "url":        "app.gtcheckintransaction.transferinbyemployee",
//                                 "parentName": "app.gtcheckintransaction",
//                                 "accessType": !this.userData.gtData.gtAccessMap && isFromFav ? "E" :
//                                     (this.userCanEditPageForGt('GTfrmCheckInCustomer233') ||
//                                  this.userCanEditPageForGt('GTfrmCheckInEmp233') ||
//                                  this.userCanEditPageForGt('GTfrmCheckInSupplier233') ||
//                                  this.userCanEditPageForGt('GTfrmTransferInEmp233')) ? "E" : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmCheckIn'
//                             }
//                         ]
//                     }
//                 ]
//             });
//             menuItemArr.push({
//                 "menuName": lang.REPORTS,
//                 "ul":       [
//                     {
//                         "li": [
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtCurrInUseRpt245'),
//                                 "name":         lang.ASSETS_CURRENTLY_IN_USE,
//                                 "url":          "app.codemaintenance.gtassetscurrentlyinuse",
//                                 "parentName":   "app.codemaintenance.gtassetscurrentlyinuse",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtCurrInUseRpt245 ? this.userData.gtData.gtAccessMap.GTfrmGtCurrInUseRpt245.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtCurrInUseRpt245'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtHistInUseRpt245'),
//                                 "name":         lang.ASSET_HISTORY,
//                                 "url":          "app.codemaintenance.gtassethistory", // app.gageandtool.gtprocess
//                                 "parentName":   "app.codemaintenance.gtassethistory",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtHistInUseRpt245 ? this.userData.gtData.gtAccessMap.GTfrmGtHistInUseRpt245.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtHistInUseRpt245'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGTCalibCertLetter239'),
//                                 "name":         lang.CALIBRATION_CERTIFICATION_LETTER,
//                                 "url":          "app.codemaintenance.gtcertificationletter", // app.gageandtool.gtprocess
//                                 "parentName":   "app.codemaintenance.gtcertificationletter",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGTCalibCertLetter239 ? this.userData.gtData.gtAccessMap.GTfrmGTCalibCertLetter239.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGTCalibCertLetter239'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtCalibHistRpt239'),
//                                 "name":         lang.CALIBRATION_HISTORY,
//                                 "url":          "app.codemaintenance.gtcalibrationhistory",
//                                 "parentName":   "app.codemaintenance.gtcalibrationhistory",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtCalibHistRpt239 ? this.userData.gtData.gtAccessMap.GTfrmGtCalibHistRpt239.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtCalibHistRpt239'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtCalibSchedRpt239'),
//                                 "name":         lang.CALIBRATION_SCHEDULE,
//                                 "url":          "app.codemaintenance.gtcalibrationschedule", // app.gageandtool.gtprocess
//                                 "parentName":   "app.codemaintenance.gtcalibrationschedule",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtCalibSchedRpt239 ? this.userData.gtData.gtAccessMap.GTfrmGtCalibSchedRpt239.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtCalibSchedRpt239'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtInactiveToolsRpt245'),
//                                 "name":         lang.INACTIVE_ASSETS,
//                                 "url":          "app.codemaintenance.gtinactivetools",
//                                 "parentName":   "app.codemaintenance.gtinactivetools",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtInactiveToolsRpt245 ? this.userData.gtData.gtAccessMap.GTfrmGtInactiveToolsRpt245.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtInactiveToolsRpt245'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtOverdueToolsRpt245'),
//                                 "name":         lang.OVERDUE_ASSETS,
//                                 "url":          "app.codemaintenance.gtoverdueassets", // app.gageandtool.gtprocess
//                                 "parentName":   "app.codemaintenance.gtoverdueassets",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtOverdueToolsRpt245 ? this.userData.gtData.gtAccessMap.GTfrmGtOverdueToolsRpt245.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtOverdueToolsRpt245'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtPmHistRpt239'),
//                                 "name":         lang.PM_HISTORY,
//                                 "url":          "app.codemaintenance.gtpmhistory", // app.gageandtool.gtprocess
//                                 "parentName":   "app.codemaintenance.gtpmhistory",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtPmHistRpt239 ? this.userData.gtData.gtAccessMap.GTfrmGtPmHistRpt239.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtPmHistRpt239'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtPmSchedRpt239'),
//                                 "name":         lang.PM_SCHEDULE,
//                                 "url":          "app.codemaintenance.gtpmschedule", // app.gageandtool.gtprocess
//                                 "parentName":   "app.codemaintenance.gtpmschedule",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtPmSchedRpt239 ? this.userData.gtData.gtAccessMap.GTfrmGtPmSchedRpt239.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtPmSchedRpt239'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmReprintRpt245'),
//                                 "name":         lang.REPRINT_RECEIPTS,
//                                 "url":          "app.codemaintenance.gtreprintreceipts",
//                                 "parentName":   "app.codemaintenance.gtpmschedule",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmReprintRpt245 ? this.userData.gtData.gtAccessMap.GTfrmReprintRpt245.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmReprintRpt245'
//                             }
//                         ]
//                     },
//                     {
//                         "name": lang.CONSUMABLE_INVENTORY,
//                         "li":   [
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmReorderPoint1156'),
//                                 "name":         lang.REORDER_POINT,
//                                 "url":          "app.codemaintenance.reorderpoint",
//                                 "parentName":   "app.codemaintenance.reorderpoint",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmReorderPoint1156 ? this.userData.gtData.gtAccessMap.GTfrmReorderPoint1156.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmReorderPoint1156'
//                             }
//                         ]
//                     }
//                 ]
//             });
//         }
//         let gtAdmin = [];
//         if (this.userData.businessUnitObj.buIsMasterBu != 'T' && this.userData.gtData) {
//             gtAdmin.push({
//                 "name": lang.GENERAL,
//                 "li":   [
//                     {
//                         "isVisible":    (this.userCanViewPageForGt('GTfrmGtCommCrit477') && this.userData.businessUnitObj.buIsMasterBu == 'F'),
//                         "name":         lang.COMMON_CALIBRATION_PM_CRITERIA,
//                         "url":          "app.commoncalibration.commoncalibrationquery",
//                         "parentName":   "app.commoncalibration",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtCommCrit477 ? this.userData.gtData.gtAccessMap.GTfrmGtCommCrit477.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmGtCommCrit477'
//                     },
//                     {
//                         "isVisible":    (this.userCanViewPageForGt('GTfrmGtDfltCrit477') && this.userData.businessUnitObj.buIsMasterBu == 'F'),
//                         "name":         lang.DEFAULT_CALIBRATION_PM_CRITERIA,
//                         "url":          "app.defaultcalibration.defaultcalibrationdetail",
//                         "parentName":   "app.defaultcalibration",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtDfltCrit477 ? this.userData.gtData.gtAccessMap.GTfrmGtDfltCrit477.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmGtCommCrit477'
//                     },
//                     {
//                         "isVisible":    (this.userCanViewPageForGt('GTfrmGtEscalation476') && this.userData.businessUnitObj.buIsMasterBu == 'F'),
//                         "name":         lang.ESCALATION,
//                         "url":          "app.gtescalation.gtescalationquery",
//                         "parentName":   "app.gtescalation",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtEscalation476 ? this.userData.gtData.gtAccessMap.GTfrmGtEscalation476.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmGtEscalation476'
//                     },
//                     {
//                         "isVisible":    (this.userCanViewPageForGt('GTfrmGtCommToCrit477') && this.userData.businessUnitObj.buIsMasterBu == 'F'),
//                         "name":         lang.PROCEDURE_TO_COMMON_RELATION,
//                         "url":          "app.proceduretocommonrelation.proceduretocommonrelationquery",
//                         "parentName":   "app.proceduretocommonrelation",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtCommToCrit477 ? this.userData.gtData.gtAccessMap.GTfrmGtCommToCrit477.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmGtCommToCrit477'
//                     },
//                     {
//                         "isVisible":    (this.userCanViewPageForGt('GTfrmGtProgramToLogin476') && this.userData.businessUnitObj.buIsMasterBu == 'F'),
//                         "name":         lang.PROGRAM_TO_NOTIFICATION_RELATION,
//                         "url":          "app.programtonotificationrelation.programtonotificationrelationquery",
//                         "parentName":   "app.programtonotificationrelation",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtProgramToLogin476 ? this.userData.gtData.gtAccessMap.GTfrmGtProgramToLogin476.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmGtProgramToLogin476'
//                     },
//                     {
//                         "isVisible":    (this.userCanViewPageForGt('GTfrmGtCalCrit477') && this.userData.businessUnitObj.buIsMasterBu == 'F'),
//                         "name":         lang.SPECIFIC_CALIBRATION_PM_CRITERIA,
//                         "url":          "app.specificcalibration.specificcalibrationquery",
//                         "parentName":   "app.specificcalibration",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477 ? this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmGtCalCrit477'
//                     }
//                 ]
//             });
//         }
//         if (this.userData.gtData) {
//             gtAdmin.push({
//                 "name": lang.SETUP,
//                 "li":   [
//                     // {
//                     //     "isVisible": this.userCanViewPageForGt('GTfrmGtToolFamily475'),
//                     //     "name": lang.GT_SETUP_ASSET_FAMILY,
//                     //     "url": "app.programtonotificationrelation.programtonotificationrelationquery", //???
//                     //     "accessType": this.userData.gtData.gtAccessMap.GTfrmGtToolFamily475 ? this.userData.gtData.gtAccessMap.GTfrmGtToolFamily475.accessType : "N"
//                     // },
//                     {
//                         "isVisible":    this.userCanViewPageForGt('GTfrmGtToolFamily475'),
//                         "name":         lang.ASSET_FAMILY,
//                         "url":          "app.codemaintenance.assetfamily.assetfamilyquery",
//                         "parentName":   "app.codemaintenance.assetfamily",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtToolFamily475 ? this.userData.gtData.gtAccessMap.GTfrmGtToolFamily475.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmGtToolFamily475'
//                     },
//                     {
//                         "isVisible":    this.userCanViewPageForGt('GTfrmGtType475'),
//                         "name":         lang.GT_TYPE,
//                         "url":          "app.gttype.gttypelist",
//                         "parentName":   "app.gttype",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtType475 ? this.userData.gtData.gtAccessMap.GTfrmGtType475.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmGtType475'
//                     },
//                     {
//                         "isVisible":    this.userCanViewPageForGt('GTfrmNotificationTemplate475') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                         "name":         lang.NOTIFICATION_TEMPLATE,
//                         "url":          "app.gtnotificationtemplate",
//                         "parentName":   "app.gtnotificationtemplate",
//                         "accessType":   this.userData && this.userData.menuAccessMap.GTfrmNotificationTemplate475 ? this.userData.menuAccessMap.GTfrmNotificationTemplate475.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmNotificationTemplate475'
//                     }
//                 ]
//             });
//         }

//         if (this.userData.gtData) {
//             gtAdmin.push({
//                 "name": lang.CONSUMABLE_INVENTORY,
//                 "li":   [
//                     {
//                         "isVisible":    this.userCanViewPageForGt('GTfrmConsumableItem1150') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                         "name":         lang.CONSUMABLE_ITEM,
//                         "url":          "app.consumableitem.consumableitemquery",
//                         "parentName":   "app.consumableitem",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmConsumableItem1150 ? this.userData.gtData.gtAccessMap.GTfrmConsumableItem1150.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmConsumableItem1150'
//                     },
//                     {
//                         "isVisible":    this.userCanViewPageForGt('GTfrmConsumableInventory1150') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                         "name":         lang.CONSUMABLE_INVENTORY,
//                         "url":          "app.consumableinventory.consumableinventoryquery",
//                         "parentName":   "app.consumableinventory",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmConsumableInventory1150 ? this.userData.gtData.gtAccessMap.GTfrmConsumableInventory1150.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmConsumableInventory1150'
//                     },
//                     {
//                         "isVisible":    this.userCanViewPageForGt('GTfrmViewConsumableTransactions1150') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                         "name":         lang.VIEW_CONSUMABLE_TRANSACTIONS,
//                         "url":          "app.viewconsumabletransactions.viewconsumabletransactionsquery",
//                         "parentName":   "app.viewconsumabletransactions",
//                         "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmViewConsumableTransactions1150 ? this.userData.gtData.gtAccessMap.GTfrmViewConsumableTransactions1150.accessType : "N",
//                         "moduleName":   "GT",
//                         "moduleAccess": 'GTfrmViewConsumableTransactions1150'
//                     }
//                 ]
//             });
//         }

//         menuItemArr.push({
//             "menuName": lang.ADMINISTRATION,
//             "ul":       gtAdmin
//         });
//         if (this.userData.gtData) {
//             menuItemArr.push({
//                 "menuName": lang.CODE_MAINTENANCE,
//                 "ul":       [
//                     {
//                         "li": [
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtCategoryCodes262'),
//                                 "name":         lang.ASSET_CATEGORY,
//                                 "url":          "app.codemaintenance.assetcategory.assetcategoryquery",
//                                 "parentName":   "app.codemaintenance.assetcategory",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtCategoryCodes262 ? this.userData.gtData.gtAccessMap.GTfrmGtCategoryCodes262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtCategoryCodes262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtToolClass262'),
//                                 "name":         lang.ASSET_CLASSIFICATION,
//                                 "url":          "app.codemaintenance.assetclassification.assetclassificationquery",
//                                 "parentName":   "app.codemaintenance.assetclassification",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtToolClass262 ? this.userData.gtData.gtAccessMap.GTfrmGtToolClass262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtToolClass262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtToolCriticalityCode262'),
//                                 "name":         lang.ASSET_CRITICALITY_CODE,
//                                 "url":          "app.codemaintenance.assetcriticalitycode.assetcriticalitycodequery",
//                                 "parentName":   "app.codemaintenance.assetcriticalitycode",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtToolCriticalityCode262 ? this.userData.gtData.gtAccessMap.GTfrmGtToolCriticalityCode262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtToolCriticalityCode262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtToolLimitationCode262'),
//                                 "name":         lang.ASSET_LIMITATION,
//                                 "url":          "app.codemaintenance.assetlimitation.assetlimitationquery",
//                                 "parentName":   "app.codemaintenance.assetlimitation",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtToolLimitationCode262 ? this.userData.gtData.gtAccessMap.GTfrmGtToolLimitationCode262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtToolLimitationCode262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtStatusCodes262'),
//                                 "name":         lang.TOOLCONSUMABLE_STATUS,
//                                 "url":          "app.codemaintenance.assetstatus.assetstatusquery",
//                                 "parentName":   "app.codemaintenance.assetstatus",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtStatusCodes262 ? this.userData.gtData.gtAccessMap.GTfrmGtStatusCodes262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtStatusCodes262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtFedSupplyClass262'),
//                                 "name":         lang.FEDERAL_SUPPLY_CLASSIFICATION,
//                                 "url":          "app.codemaintenance.federalsupplyclassification.federalsupplyclassificationquery",
//                                 "parentName":   "app.codemaintenance.federalsupplyclassification",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtFedSupplyClass262 ? this.userData.gtData.gtAccessMap.GTfrmGtFedSupplyClass262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtFedSupplyClass262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtFedSupplyCode262'),
//                                 "name":         lang.FEDERAL_SUPPLY_CODE,
//                                 "url":          "app.codemaintenance.federalsupplycode.federalsupplycodequery",
//                                 "parentName":   "app.codemaintenance.federalsupplycode",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtFedSupplyCode262 ? this.userData.gtData.gtAccessMap.GTfrmGtFedSupplyCode262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtFedSupplyCode262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmIndustrialSecClassification262'),
//                                 "name":         lang.INDUSTRIAL_SECURITY_CLASSIFICATION,
//                                 "url":          "app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationquery",
//                                 "parentName":   "app.codemaintenance.industrialsecurityclassification",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmIndustrialSecClassification262 ? this.userData.gtData.gtAccessMap.GTfrmIndustrialSecClassification262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmIndustrialSecClassification262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGTIntervalType262'),
//                                 "name":         lang.INTERVAL_TYPE,
//                                 "url":          "app.codemaintenance.intervaltype.intervaltypequery",
//                                 "parentName":   "app.codemaintenance.intervaltype",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGTIntervalType262 ? this.userData.gtData.gtAccessMap.GTfrmGTIntervalType262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGTIntervalType262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtCommCode262'),
//                                 "name":         lang.PROCEDURE_CODE,
//                                 "url":          "app.codemaintenance.procedurecode.procedurecodequery",
//                                 "parentName":   "app.codemaintenance.procedurecode",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtCommCode262 ? this.userData.gtData.gtAccessMap.GTfrmGtCommCode262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtCommCode262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtRepairCodes262'),
//                                 "name":         lang.REPAIR,
//                                 "url":          "app.codemaintenance.repair.repairquery",
//                                 "parentName":   "app.codemaintenance.repair",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtRepairCodes262 ? this.userData.gtData.gtAccessMap.GTfrmGtRepairCodes262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtRepairCodes262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtStockRooms262'),
//                                 "name":         lang.STOCK_ROOM,
//                                 "url":          "app.codemaintenance.stockroom.stockroomquery",
//                                 "parentName":   "app.codemaintenance.stockroom",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtStockRooms262 ? this.userData.gtData.gtAccessMap.GTfrmGtStockRooms262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtStockRooms262'
//                             },
//                             {
//                                 "isVisible":    this.userCanViewPageForGt('GTfrmGtLocationCodes262'),
//                                 "name":         lang.STOCK_ROOM_LOCATION,
//                                 "url":          "app.codemaintenance.stockroomlocation.stockroomlocationquery",
//                                 "parentName":   "app.codemaintenance.stockroomlocation",
//                                 "accessType":   !this.userData.gtData.gtAccessMap && isFromFav ? "E" : this.userData.gtData.gtAccessMap.GTfrmGtLocationCodes262 ? this.userData.gtData.gtAccessMap.GTfrmGtLocationCodes262.accessType : "N",
//                                 "moduleName":   "GT",
//                                 "moduleAccess": 'GTfrmGtLocationCodes262'
//                             }
//                         ]
//                     }
//                 ]
//             });
//         }
//         // {
//         //     "menuName": lang.SET_UP,
//         //     "ul": [
//         //         {
//         //         "li": [{
//         //             "name": lang.BUSINESS_UNIT,
//         //             "url": "app.accesscontrol.businessunitsetup.businessunitlist",
//         //             "isVisible": this.userCanViewPage('ACfrmAcBum332'),
//         //             "accessType": this.userData && this.userData.menuAccessMap["ACfrmAcBum332"] ? this.userData.menuAccessMap["ACfrmAcBum332"].accessType : "N"
//         //         },
//         //         {
//         //             "name": lang.GLOBAL_PRODUCT_PARAMETERS,
//         //             "url": "app.accesscontrol.globalproductparameters.globalproductparametersactivation",
//         //             "isVisible": this.userCanViewPage('ACfrmGSetup332'),
//         //             "accessType": this.userData && this.userData.menuAccessMap["ACfrmGSetup332"] ? this.userData.menuAccessMap["ACfrmGSetup332"].accessType : "N"
//         //         }]
//         //     }]
//         // }
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.GAGE_AND_TOOL_MANAGEMENT,
//                 "menuItem": menuItemArr
//             }
//         };

//         return megaMenu;
//     }

//     getAccessControl(lang) {////
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.ACCESS_CONTROL,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('ACfrmLoginIdSetup318') && this.userCanViewPage('ACtsFormView319'),
//                                         "name":       lang.LOGIN_ID,
//                                         "url":        "app.accesscontrol.loginid.loginidquery",
//                                         "parentName": "app.accesscontrol.loginid",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmLoginIdSetup318 ? this.userData.menuAccessMap.ACfrmLoginIdSetup318.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('ACfrmAcAccessSetup318'),
//                                         "name":       lang.MENU_ITEM_ACCESS,
//                                         "url":        "app.accesscontrol.menuitemaccess.securitygrouplist",
//                                         "parentName": "app.accesscontrol.menuitemaccess",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmAcAccessSetup318 ? this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('ACfrmAcAccessSetup318'),
//                                         "name":       "Menu Item Access Angular",
//                                         "url":        "app.accesscontrol.menuitemaccessangular.securitygrouplist",
//                                         "parentName": "app.accesscontrol.menuitemaccessangular",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmAcAccessSetup318 ? this.userData.menuAccessMap.ACfrmAcAccessSetup318.accessType : "N"
//                                     },
//                                     // {
//                                     //     "isVisible": this.userCanViewPage('TMfrmTMPersonnelMaster571'),
//                                     //     "name": lang.PERSONNEL_MASTER,
//                                     //     "url": "app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist",
//                                     //     "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMPersonnelMaster571 ? this.userData.menuAccessMap.TMfrmTMPersonnelMaster571.accessType : "N",
//                                     //     "module": "AC"
//                                     // },
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.GENERAL,
//                         "ul":       [
//                             {
//                                 "li": [
//                                 //     {
//                                 //     "name":       lang.CLONE_DATA,
//                                 //     "url":        "app.accesscontrol.clonedata.exportdata",
//                                 //     "isVisible":  this.userCanViewPage('ACfrmCloneData326'),
//                                 //     "parentName": "app.accesscontrol.clonedata",
//                                 //     "accessType": this.userData && this.userData.menuAccessMap.ACfrmCloneData326 ? this.userData.menuAccessMap.ACfrmCloneData326.accessType : "N"
//                                 // },
//                                     {
//                                         "name":       lang.LOGGED_IN_USERS,
//                                         "url":        "app.accesscontrol.loggedinusers.loggedinuserslist",
//                                         "isVisible":  this.userCanViewPage('ACfrmLoggedInUser326'),
//                                         "parentName": "app.accesscontrol.loggedinusers",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmLoggedInUser326 ? this.userData.menuAccessMap.ACfrmLoggedInUser326.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.MASS_DOCUMENT_REASSIGNMENT,
//                                         "url":        "app.massdocreassignment.massdocreassignmentquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmMassDocReassign326'),
//                                         "parentName": "app.massdocreassignment",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmMassDocReassign326 ? this.userData.menuAccessMap.ACfrmMassDocReassign326.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.MOTD,
//                                         "url":        "app.motd.motdquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmGMotd326'),
//                                         "parentName": "app.motd",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmGMotd326 ? this.userData.menuAccessMap.ACfrmGMotd326.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.RECORD_LOCK,
//                                         "url":        "app.codemaintenance.recordlock.recordlockquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmGLockFile326'),
//                                         "parentName": "app.codemaintenance.recordlock",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmGLockFile326 ? this.userData.menuAccessMap.ACfrmGLockFile326.accessType : "N"
//                                     }, {
//                                         "name":       lang.SECURITY_GROUP,
//                                         "url":        "app.accesscontrol.acsecuritygroup.acsecuritygroupquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmSecGroupMaint326'),
//                                         "parentName": "app.accesscontrol.acsecuritygroup",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmSecGroupMaint326 ? this.userData.menuAccessMap.ACfrmSecGroupMaint326.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.TRANSACTION_LOG,
//                                         "url":        "app.accesscontrol.transactionlog.transactionlogquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmTransactionLog326'),
//                                         "parentName": "app.accesscontrol.transactionlog",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmTransactionLog326 ? this.userData.menuAccessMap.ACfrmTransactionLog326.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.SERVER_LOG_MAINTENANCE,
//                                         "url":        "app.accesscontrol.serverlogmaintenance",
//                                         "isVisible":  this.userCanViewPage('ACfrmServerLogMaintenance326'),
//                                         "parentName": "app.accesscontrol.serverlogmaintenance",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmServerLogMaintenance326 ?
//                                             this.userData.menuAccessMap.ACfrmServerLogMaintenance326.accessType : "N"
//                                     }

//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.CODE_MAINTENANCE,
//                         "ul":       [
//                             {

//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('ACfrmGApprGroups330'),
//                                         "name":       lang.APPROVAL_GROUP,
//                                         "url":        "app.approvalgroup.approvalgroupquery",
//                                         "parentName": "app.approvalgroup",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmGApprGroups330 ? this.userData.menuAccessMap.ACfrmGApprGroups330.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('ACfrmAcCountryCode330'),
//                                         "name":       lang.COUNTRY_CODE,
//                                         "url":        "app.codemaintenance.countrycode.countrycodequery",
//                                         "parentName": "app.codemaintenance.countrycode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmAcCountryCode330 ? this.userData.menuAccessMap.ACfrmAcCountryCode330.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.DEPARTMENT,
//                                         "url":        "app.codemaintenance.department.departmentquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmGDepartments330'),
//                                         "parentName": "app.codemaintenance.department",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmGDepartments330 ? this.userData.menuAccessMap.ACfrmGDepartments330.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.EXPORT_CLASSIFICATION,
//                                         "url":        "app.codemaintenance.exportclassification.exportclassificationquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmExportClassification330'),
//                                         "parentName": "app.codemaintenance.exportclassification",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmExportClassification330 ? this.userData.menuAccessMap.ACfrmExportClassification330.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.EXPORT_LICENSE,
//                                         "url":        "app.exportlicense.exportlicensequery",
//                                         "isVisible":  this.userCanViewPage('ACfrmExportLicense330'),
//                                         "parentName": "app.exportlicense",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmExportLicense330 ? this.userData.menuAccessMap.ACfrmExportLicense330.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMJobCode575'),
//                                         "name":       lang.JOB_CODE,
//                                         "url":        "app.trainingmanagement.tmjobtype.tmjobtypequery",
//                                         "parentName": "app.trainingmanagement.tmjobtype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMJobCode575 ? this.userData.menuAccessMap.TMfrmTMJobCode575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMPersonnelClass575'),
//                                         "name":       lang.PERSONNEL_CLASS,
//                                         "url":        "app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery",
//                                         "parentName": "app.trainingmanagement.tmpersonnelclass",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMPersonnelClass575 ? this.userData.menuAccessMap.TMfrmTMPersonnelClass575.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('TMfrmTMPersonnelType575'),
//                                         "name":       lang.PERSONNEL_TYPE,
//                                         "url":        "app.trainingmanagement.tmpersonneltype.tmpersonneltypequery",
//                                         "parentName": "app.trainingmanagement.tmpersonneltype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMPersonnelType575 ? this.userData.menuAccessMap.TMfrmTMPersonnelType575.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.SUBSCRIPTION_IDENTIFIER,
//                                         "url":        "app.codemaintenance.subscriptionidentifier.subscriptionidentifierquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmGSubscriptionIdent330'),
//                                         "parentName": "app.codemaintenance.subscriptionidentifier",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmGSubscriptionIdent330 ? this.userData.menuAccessMap.ACfrmGSubscriptionIdent330.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.TITLE_OCCUPATION,
//                                         "url":        "app.codemaintenance.titleoccupation.titleoccupationquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmAcPersonnelTitle330'),
//                                         "parentName": "app.codemaintenance.titleoccupation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmAcPersonnelTitle330 ? this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.WORK_SHIFT,
//                                         "url":        "app.codemaintenance.workshift.workshiftquery",
//                                         "isVisible":  this.userCanViewPage('ACfrmGWorkShift330'),
//                                         "parentName": "app.codemaintenance.workshift",
//                                         "accessType": this.userData && this.userData.menuAccessMap.ACfrmGWorkShift330 ? this.userData.menuAccessMap.ACfrmGWorkShift330.accessType : "N"
//                                     },
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [
//                             {
//                                 "li": [ {
//                                     "name":       lang.BUSINESS_UNIT,
//                                     "url":        "app.accesscontrol.businessunitsetup.businessunitlist",
//                                     "isVisible":  this.userCanViewPage('ACfrmAcBum332'),
//                                     "parentName": "app.accesscontrol.businessunitsetup",
//                                     "accessType": this.userData && this.userData.menuAccessMap.ACfrmAcBum332 ? this.userData.menuAccessMap.ACfrmAcBum332.accessType : "N"
//                                 },
//                                 {
//                                     "name":       lang.GLOBAL_PRODUCT_PARAMETERS,
//                                     "url":        "app.accesscontrol.globalproductparameters.globalproductparametersactivation",
//                                     "isVisible":  this.userCanViewPage('ACfrmGSetup332'),
//                                     "parentName": "app.accesscontrol.globalproductparameters",
//                                     "accessType": this.userData && this.userData.menuAccessMap.ACfrmGSetup332 ? this.userData.menuAccessMap.ACfrmGSetup332.accessType : "N"
//                                 },
//                                 {
//                                     "isVisible":  this.userCanViewPage('TMfrmTMSetup577'),
//                                     "name":       lang.TM_PARAMETERS,
//                                     "url":        "app.trainingmanagement.tmsetup.tmsetuplist",
//                                     "parentName": "app.trainingmanagement.tmsetup",
//                                     "accessType": this.userData && this.userData.menuAccessMap.TMfrmTMSetup577 ? this.userData.menuAccessMap.TMfrmTMSetup577.accessType : "N",
//                                     "module":     "AC"
//                                 },
//                                 {
//                                     "name":       lang.WORK_DAY,
//                                     "url":        "app.accesscontrol.acworkday.acworkdaylist",
//                                     "isVisible":  this.userCanViewPage('ACfrmGWorkDays332'),
//                                     "parentName": "app.accesscontrol.acworkday",
//                                     "accessType": this.userData && this.userData.menuAccessMap.ACfrmGWorkDays332 ? this.userData.menuAccessMap.ACfrmGWorkDays332.accessType : "N"
//                                 },
//                                 {
//                                     "name":       lang.IMPORT_EXPORT_BU_SETTINGS,
//                                     "url":        "app.accesscontrol.importexportbusettings",
//                                     "isVisible":  this.userCanViewPage('ACfrmImportExportBuSettings332'),
//                                     "parentName": "app.accesscontrol.importexportbusettings",
//                                     "accessType": this.userData && this.userData.menuAccessMap.ACfrmImportExportBuSettings ?
//                                         this.userData.menuAccessMap.ACfrmImportExportBuSettings332.accessType : "N"
//                                 }
//                                 ]
//                             } ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getComplaintHandling(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.COMPLAINT_HANDLING,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChProcess502'),
//                                         "name":       lang.COMPLAINT_HANDLING,
//                                         "url":        "app.complainthandling.chlist",
//                                         "parentName": "app.complainthandling",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChProcess502 ? this.userData.menuAccessMap.CHfrmChProcess502.accessType : "N")
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChStandardLetterRpt504'),
//                                         "name":       lang.CH_LETTER,
//                                         "url":        "app.chreports.chletter",
//                                         "parentName": "app.chreports.chletter",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChStandardLetterRpt504 ? this.userData.menuAccessMap.CHfrmChStandardLetterRpt504.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChListingRpt504'),
//                                         "name":       lang.CH_LISTING,
//                                         "url":        "app.chreports.chlisting",
//                                         "parentName": "app.chreports.chlisting",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChListingRpt504 ? this.userData.menuAccessMap.CHfrmChListingRpt504.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChParetoRpt504'),
//                                         "name":       lang.CH_PARETO,
//                                         "url":        "app.chreports.chpareto",
//                                         "parentName": "app.chreports.chpareto",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChParetoRpt504 ? this.userData.menuAccessMap.CHfrmChParetoRpt504.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChRelaChToCaRpt504'),
//                                         "name":       lang.CH_TO_CA_RELATION,
//                                         "url":        "app.chreports.chtocarelation",
//                                         "parentName": "app.chreports.chtocarelation",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChRelaChToCaRpt504 ? this.userData.menuAccessMap.CHfrmChRelaChToCaRpt504.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChRelaChToNcRpt504'),
//                                         "name":       lang.CH_TO_NC_RELATION,
//                                         "url":        "app.chreports.chtoncrelation",
//                                         "parentName": "app.chreports.chtoncrelation",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChRelaChToNcRpt504 ? this.userData.menuAccessMap.CHfrmChRelaChToNcRpt504.accessType : "N")
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChCostWorkType509'),
//                                         "name":       lang.COST_WORK_TYPE,
//                                         "url":        "app.codemaintenance.costworktype.costworktypequery",
//                                         "parentName": "app.codemaintenance.costworktype",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChCostWorkType509 ? this.userData.menuAccessMap.CHfrmChCostWorkType509.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChCustomerTypeCode509') && !this.userData.restrictCustomer,
//                                         "name":       lang.CUSTOMER_TYPE,
//                                         "url":        "app.codemaintenance.customertype.customertypequery",
//                                         "parentName": "app.codemaintenance.customertype",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChCustomerTypeCode509 ? this.userData.menuAccessMap.CHfrmChCustomerTypeCode509.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChEnvironment509'),
//                                         "name":       lang.ENVIRONMENT,
//                                         "url":        "app.codemaintenance.environment.environmentquery",
//                                         "parentName": "app.codemaintenance.environment",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChEnvironment509 ? this.userData.menuAccessMap.CHfrmChEnvironment509.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChEventLocation509'),
//                                         "name":       lang.EVENT_LOCATION,
//                                         "url":        "app.codemaintenance.eventlocation.eventlocationquery",
//                                         "parentName": "app.codemaintenance.eventlocation",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChEventLocation509 ? this.userData.menuAccessMap.CHfrmChEventLocation509.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChManufacturerSite509'),
//                                         "name":       lang.MANUFACTURER_SITE,
//                                         "url":        "app.codemaintenance.manufacturersite.manufacturersitequery",
//                                         "parentName": "app.codemaintenance.manufacturersite",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChManufacturerSite509 ? this.userData.menuAccessMap.CHfrmChManufacturerSite509.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChSourceCode509'),
//                                         "name":       lang.SOURCE_CODE,
//                                         "url":        "app.codemaintenance.sourcecode.sourcecodequery",
//                                         "parentName": "app.codemaintenance.sourcecode",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChSourceCode509 ? this.userData.menuAccessMap.CHfrmChSourceCode509.accessType : "N")
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChEscalation508'),
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.chescalation.chescalationquery",
//                                         "parentName": "app.chescalation",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChEscalation508 ? this.userData.menuAccessMap.CHfrmChEscalation508.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmViewPersonOrApprGrp508'),
//                                         "name":       lang.VIEW_PERSON_APPR_GRP,
//                                         "url":        "app.chpersonorapprovalgroup.chpersonorapprovalgroupquery",
//                                         "parentName": "app.chpersonorapprovalgroup",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmViewPersonOrApprGrp508 ? this.userData.menuAccessMap.CHfrmViewPersonOrApprGrp508.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChVoid508'),
//                                         "name":       lang.VOID_COMPLAINT,
//                                         "url":        "app.chvoidcomplaint.chvoidcomplaintquery",
//                                         "parentName": "app.chvoidcomplaint",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChVoid508 ? this.userData.menuAccessMap.CHfrmChVoid508.accessType : "N")
//                                     },
//                                 ]
//                             },
//                             {
//                                 "name": lang.MODULE_SETUP,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChStandardLetter506'),
//                                         "name":       lang.CH_LETTER_TYPE,
//                                         "url":        "app.chlettertype.chlettertypelist",
//                                         "parentName": "app.chlettertype",
//                                         "accessType": (this.userData.menuAccessMap.CHfrmChStandardLetter506 ? this.userData.menuAccessMap.CHfrmChStandardLetter506.accessType : "N")
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChProcessRptSetup506'),
//                                         "name":       lang.CH_PROCESS_REPORT_TYPE,
//                                         "url":        "app.chprocessreporttype.chprocessreporttypelist",
//                                         "parentName": "app.chprocessreporttype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CHfrmChProcessRptSetup506 ? this.userData.menuAccessMap.CHfrmChProcessRptSetup506.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmChType506'),
//                                         "name":       lang.CH_TYPE,
//                                         "url":        "app.chtype.chtypelist",
//                                         "parentName": "app.chtype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CHfrmChType506 ? this.userData.menuAccessMap.CHfrmChType506.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CHfrmNotificationTemplate506') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.chnotificationtemplate",
//                                         "parentName": "app.chnotificationtemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CHfrmNotificationTemplate506 ? this.userData.menuAccessMap.CHfrmNotificationTemplate506.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]

//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getAuditManagement(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.AUDIT_MANAGEMENT,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAMAudit384'),
//                                         "name":       lang.AUDIT_MANAGEMENT,
//                                         "url":        "app.auditprocess.auditlist",
//                                         "parentName": "app.auditprocess",
//                                         "accessType": (this.userData.menuAccessMap.AMfrmAMAudit384 ? this.userData.menuAccessMap.AMfrmAMAudit384.accessType : "N")
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmRelationToCaRpt406'),
//                                         "name":       lang.AM_TO_CA_RELATION,
//                                         "url":        "app.auditadministration.amtocarelationreport",
//                                         "parentName": "app.auditadministration.amtocarelationreport",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmRelationToCaRpt406 ? this.userData.menuAccessMap.AMfrmAmRelationToCaRpt406.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAuditCompletionReport406'),
//                                         "name":       lang.AUDIT_COMPLETION,
//                                         "url":        "app.auditadministration.auditcompletionreport",
//                                         "parentName": "app.auditadministration.auditcompletionreport",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAuditCompletionReport406 ? this.userData.menuAccessMap.AMfrmAuditCompletionReport406.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAuditScheduleReport406'),
//                                         "name":       lang.AUDIT_SCHEDULE,
//                                         "url":        "app.auditadministration.auditschedulereport",
//                                         "parentName": "app.auditadministration.auditschedulereport",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAuditScheduleReport406 ? this.userData.menuAccessMap.AMfrmAuditScheduleReport406.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAuditScheduleCalendarReport406'),
//                                         "name":       lang.AUDIT_SCHEDULE_CALENDAR,
//                                         "url":        "app.auditadministration.auditschedulecalendarreport",
//                                         "parentName": "app.auditadministration.auditschedulecalendarreport",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAuditScheduleCalendarReport406 ? this.userData.menuAccessMap.AMfrmAuditScheduleCalendarReport406.accessType : "N"
//                                     }
//                                 ],
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmObjectiveComments398'),
//                                         "name":       lang.AUDIT_OBJECTIVE_COMMENTS,
//                                         "url":        "app.auditobjectivecomments.auditobjectivecommentsquery",
//                                         "parentName": "app.auditobjectivecomments",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmObjectiveComments398 ? this.userData.menuAccessMap.AMfrmAmObjectiveComments398.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmPassFailCodes398'),
//                                         "name":       lang.PASS_OR_FAIL_CODE,
//                                         "url":        "app.ampassfailcode.ampassfailcodequery",
//                                         "parentName": "app.ampassfailcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmPassFailCodes398 ? this.userData.menuAccessMap.AMfrmAmPassFailCodes398.accessType : "N"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmAuditToCrit389'),
//                                         "name":       lang.AUDIT_TYPE_TO_COMMON_RELATION,
//                                         "url":        "app.amaudittypetocommonrelation.amaudittypequery",
//                                         "parentName": "app.amaudittypetocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmAuditToCrit389 ? this.userData.menuAccessMap.AMfrmAmAuditToCrit389.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmCommodityToCriteria389'),
//                                         "name":       lang.AM_COMMODITY_TO_COMMON_CRITERIA,
//                                         "url":        "app.amcommoditytocommonrelation.amcommodityquery",
//                                         "parentName": "app.amcommoditytocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmCommodityToCriteria389 ? this.userData.menuAccessMap.AMfrmAmCommodityToCriteria389.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmCommCrit389'),
//                                         "name":       lang.COMMON_CRITERIA,
//                                         "url":        "app.amcommoncriteria.amcommoncriteriaquery",
//                                         "parentName": "app.amcommoncriteria",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmCommCrit389 ? this.userData.menuAccessMap.AMfrmAmCommCrit389.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmEscalation389'),
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.amescalation.amescalationlist",
//                                         "parentName": "app.amescalation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmEscalation389 ? this.userData.menuAccessMap.AMfrmAmEscalation389.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmProcToCrit389'),
//                                         "name":       lang.PROCESS_TO_COMMON_RELATION,
//                                         "url":        "app.amprocesstocommonrelation.amprocessquery",
//                                         "parentName": "app.amprocesstocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmProcToCrit389 ? this.userData.menuAccessMap.AMfrmAmProcToCrit389.accessType : "N",
//                                         "module":     "AM"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmPgrpToCrit389'),
//                                         "name":       lang.PART_GROUP_TO_COMMON_RELATION,
//                                         "url":        "app.ampartgrouptocommonrelation.ampartgroupquery",
//                                         "parentName": "app.ampartgrouptocommonrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmPgrpToCrit389 ? this.userData.menuAccessMap.AMfrmAmPgrpToCrit389.accessType : "N",
//                                         "module":     "AM"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmCriteria389'),
//                                         "name":       lang.SPECIFIC_CRITERIA,
//                                         "url":        "app.amspecificcriteria.amspecificcriteriaquery",
//                                         "parentName": "app.amspecificcriteria",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmCriteria389 ? this.userData.menuAccessMap.AMfrmAmCriteria389.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.SET_UP,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmAmType472'),
//                                         "name":       lang.AUDIT_TYPE,
//                                         "url":        "app.amtype.amtypelist",
//                                         "parentName": "app.amtype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmAmType472 ? this.userData.menuAccessMap.AMfrmAmType472.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('AMfrmNotificationTemplate472'),
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.amnotificationtemplate",
//                                         "parentName": "app.amnotificationtemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.AMfrmNotificationTemplate472 ? this.userData.menuAccessMap.AMfrmNotificationTemplate472.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getMasterDataManagement(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.MASTER_DATA,
//                 "menuItem": [
//                     {
//                         "menuName": lang.CODE_MAINTENANCE,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "name":       lang.ACTION,
//                                         "url":        "app.codemaintenance.action.actionquery",
//                                         "isVisible":  this.userCanViewPage('MDfrmAction953'),
//                                         "parentName": "app.codemaintenance.action",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmAction953 ? this.userData.menuAccessMap.MDfrmAction953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmApprReject953'),
//                                         "name":       lang.APPROVAL_REJECTION_REASON,
//                                         "url":        "app.codemaintenance.apprreject.apprrejectquery",
//                                         "parentName": "app.codemaintenance.apprreject",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmApprReject953 ? this.userData.menuAccessMap.MDfrmApprReject953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmBinLocation953'),
//                                         "name":       lang.BIN_LOCATION,
//                                         "url":        "app.codemaintenance.binlocation.binlocationquery",
//                                         "parentName": "app.codemaintenance.binlocation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmBinLocation953 ? this.userData.menuAccessMap.MDfrmBinLocation953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGCategoryCode953'),
//                                         "name":       lang.CATEGORY_CODE,
//                                         "url":        "app.codemaintenance.mdcategorycode.mdcategorycodequery",
//                                         "parentName": "app.codemaintenance.mdcategorycode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGCategoryCode953 ? this.userData.menuAccessMap.MDfrmGCategoryCode953.accessType : "N",
//                                         "module":     "MD"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmCause953'),
//                                         "name":       lang.CAUSE_CODE,
//                                         "url":        "app.codemaintenance.causecode.causecodequery",
//                                         "parentName": "app.codemaintenance.causecode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmCause953 ? this.userData.menuAccessMap.MDfrmCause953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmCommodity953'),
//                                         "name":       lang.COMMODITY_CODE,
//                                         "url":        "app.codemaintenance.commoditycode.commoditycodequery",
//                                         "parentName": "app.codemaintenance.commoditycode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmCommodity953 ? this.userData.menuAccessMap.MDfrmCommodity953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmComplaintCode953'),
//                                         "name":       lang.COMPLAINT_CODE,
//                                         "url":        "app.codemaintenance.complaintcode.complaintcodequery",
//                                         "parentName": "app.codemaintenance.complaintcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmComplaintCode953 ? this.userData.menuAccessMap.MDfrmComplaintCode953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmCorrectiveAction953'),
//                                         "name":       lang.CORRECTIVE_ACTION,
//                                         "url":        "app.codemaintenance.correctiveactioncode.correctiveactioncodequery",
//                                         "parentName": "app.codemaintenance.correctiveactioncode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmCorrectiveAction953 ? this.userData.menuAccessMap.MDfrmCorrectiveAction953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmCriteriaClassification953'),
//                                         "name":       lang.CRITERIA_CLASSIFICATION,
//                                         "url":        "app.codemaintenance.criteriaclassification.criteriaclassificationquery",
//                                         "parentName": "app.codemaintenance.criteriaclassification",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmCriteriaClassification953 ? this.userData.menuAccessMap.MDfrmCriteriaClassification953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmCriteriaStatus953'),
//                                         "name":       lang.CRITERIA_STATUS,
//                                         "url":        "app.codemaintenance.criteriastatus.criteriastatusquery",
//                                         "parentName": "app.codemaintenance.criteriastatus",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmCriteriaStatus953 ? this.userData.menuAccessMap.MDfrmCriteriaStatus953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmDefect953'),
//                                         "name":       lang.DEFECT_CODE,
//                                         "url":        "app.codemaintenance.defectcode.defectcodequery",
//                                         "parentName": "app.codemaintenance.defectcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmDefect953 ? this.userData.menuAccessMap.MDfrmDefect953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmDefectLocation953'),
//                                         "name":       lang.DEFECT_LOCATION,
//                                         "url":        "app.codemaintenance.defectlocation.defectlocationquery",
//                                         "parentName": "app.codemaintenance.defectlocation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmDefectLocation953 ? this.userData.menuAccessMap.MDfrmDefectLocation953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmDesignAuthority953'),
//                                         "name":       lang.DESIGN_AUTHORITY,
//                                         "url":        "app.codemaintenance.designauthority.designauthorityquery",
//                                         "parentName": "app.codemaintenance.designauthority",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmDesignAuthority953 ? this.userData.menuAccessMap.MDfrmDesignAuthority953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGModelNumber953'),
//                                         "name":       lang.END_USE_PART_MODEL,
//                                         "url":        "app.codemaintenance.endusepartmodel.endusepartmodelquery",
//                                         "parentName": "app.codemaintenance.endusepartmodel",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGModelNumber953 ? this.userData.menuAccessMap.MDfrmGModelNumber953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmFactory953'),
//                                         "name":       lang.FACTORY_CODE,
//                                         "url":        "app.codemaintenance.factorycode.factorycodequery",
//                                         "parentName": "app.codemaintenance.factorycode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmFactory953 ? this.userData.menuAccessMap.MDfrmFactory953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmFinding953'),
//                                         "name":       lang.FINDING_CODE,
//                                         "url":        "app.codemaintenance.findingcode.findingcodequery",
//                                         "parentName": "app.codemaintenance.findingcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmFinding953 ? this.userData.menuAccessMap.MDfrmFinding953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmFracasIdentifier953'),
//                                         "name":       lang.FRACAS_IDENTIFIER,
//                                         "url":        "app.codemaintenance.fracas.fracasquery",
//                                         "parentName": "app.codemaintenance.fracas",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmFracasIdentifier953 ? this.userData.menuAccessMap.MDfrmFracasIdentifier953.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.LOCATION_CODE,
//                                         "url":        "app.codemaintenance.locationcode.locationcodequery",
//                                         "isVisible":  this.userCanViewPage('MDfrmLocation953'),
//                                         "parentName": "app.codemaintenance.locationcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmLocation953 ? this.userData.menuAccessMap.MDfrmLocation953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmMachineCode953'),
//                                         "name":       lang.MACHINE_CODE,
//                                         "url":        "app.codemaintenance.machinecode.machinecodequery",
//                                         "parentName": "app.codemaintenance.machinecode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmMachineCode953 ? this.userData.menuAccessMap.MDfrmMachineCode953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmPartCriticalityCode953'),
//                                         "name":       lang.PART_CRITICALITY_CODE,
//                                         "url":        "app.codemaintenance.partcriticalitycode.partcriticalitycodequery",
//                                         "parentName": "app.codemaintenance.partcriticalitycode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmPartCriticalityCode953 ? this.userData.menuAccessMap.MDfrmPartCriticalityCode953.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.PART_GROUP,
//                                         "url":        "app.codemaintenance.partgroup.partgroupquery",
//                                         "isVisible":  this.userCanViewPage('MDfrmPartGroup953'),
//                                         "parentName": "app.codemaintenance.partgroup",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmPartGroup953 ? this.userData.menuAccessMap.MDfrmPartGroup953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmPlanningApprovalType953'),
//                                         "name":       lang.PLANNING_APPROVAL_TYPE,
//                                         "url":        "app.planningapprovaltype.planningapprovaltypequery",
//                                         "parentName": "app.planningapprovaltype",
//                                         "accessType": this.getUserAccessTypeValue('MDfrmPlanningApprovalType953')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmPlanningType953'),
//                                         "name":       lang.PLANNING_TYPE,
//                                         "url":        "app.masterdata.planningtype.planningtypequery",
//                                         "parentName": "app.masterdata.planningtype",
//                                         "accessType": this.getUserAccessTypeValue('MDfrmPlanningType953')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProcess953'),
//                                         "name":       lang.PROCESS_CODE,
//                                         "url":        "app.codemaintenance.processcode.processcodequery",
//                                         "parentName": "app.codemaintenance.processcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmProcess953 ? this.userData.menuAccessMap.MDfrmProcess953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProductGroup953'),
//                                         "name":       lang.PRODUCT_GROUP,
//                                         "url":        "app.codemaintenance.productgroup.productgroupquery",
//                                         "parentName": "app.codemaintenance.productgroup",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmProductGroup953 ? this.userData.menuAccessMap.MDfrmProductGroup953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProductSubGroup953'),
//                                         "name":       lang.PRODUCT_SUBGROUP,
//                                         "url":        "app.codemaintenance.productsubgroup.productsubgroupquery",
//                                         "parentName": "app.codemaintenance.productsubgroup",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmProductSubGroup953 ? this.userData.menuAccessMap.MDfrmProductSubGroup953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProgram953'),
//                                         "name":       lang.PROGRAM_CODE,
//                                         "url":        "app.codemaintenance.programcode.programcodequery",
//                                         "parentName": "app.codemaintenance.programcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmProgram953 ? this.userData.menuAccessMap.MDfrmProgram953.accessType : "N"
//                                     },
//                                     // three following menu items are also in masterData
//                                     // {
//                                     //     "isVisible":  this.userCanViewPage('MDfrmProject953'),
//                                     //     "name":       lang.PROJECT,
//                                     //     "url":        "app.codemaintenance.project.projectquery",
//                                     //     "parentName": "app.codemaintenance.project",
//                                     //     "accessType": this.userData && this.userData.menuAccessMap.MDfrmProject953 ? this.userData.menuAccessMap.MDfrmProject953.accessType : "N"
//                                     // },
//                                     // {
//                                     //     "isVisible":  this.userCanViewPage('MDfrmRepairOrders953'),
//                                     //     "name":       lang.REPAIR_ORDER,
//                                     //     "url":        "app.codemaintenance.repairorder.repairorderquery",
//                                     //     "parentName": "app.codemaintenance.repairorder",
//                                     //     "accessType": this.userData && this.userData.menuAccessMap.MDfrmRepairOrders953 ? this.userData.menuAccessMap.MDfrmRepairOrders953.accessType : "N"
//                                     // },
//                                     // {
//                                     //     "isVisible":  this.userCanViewPage('MDfrmStandardText953'),
//                                     //     "name":       lang.STANDARD_TEXT,
//                                     //     "url":        "app.codemaintenance.standardtext.standardtextquery",
//                                     //     "parentName": "app.codemaintenance.standardtext",
//                                     //     "accessType": this.userData && this.userData.menuAccessMap.MDfrmStandardText953 ? this.userData.menuAccessMap.MDfrmStandardText953.accessType : "N"
//                                     // },
//                                     {
//                                         "name":       lang.WAREHOUSE,
//                                         "url":        "app.codemaintenance.warehouse.warehousequery",
//                                         "isVisible":  this.userCanViewPage('RIfrmGWarehouse92'),
//                                         "parentName": "app.codemaintenance.warehouse",
//                                         "accessType": this.userData && this.userData.menuAccessMap.RIfrmGWarehouse92 ? this.userData.menuAccessMap.RIfrmGWarehouse92.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGRiskAssessmentLevel953'),
//                                         "name":       lang.RISK_ASSESSMENT_LEVEL,
//                                         "url":        "app.codemaintenance.riskassessmentlevel.riskassessmentlevelquery",
//                                         "parentName": "app.codemaintenance.riskassessmentlevel",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGRiskAssessmentLevel953 ? this.userData.menuAccessMap.MDfrmGRiskAssessmentLevel953.accessType : "N",
//                                         "module":     "MD"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGTaskCodes953'),
//                                         "name":       lang.TASK_CODE,
//                                         "url":        "app.codemaintenance.mdtaskcode.mdtaskcodequery",
//                                         "parentName": "app.codemaintenance.mdtaskcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGTaskCodes953 ? this.userData.menuAccessMap.MDfrmGTaskCodes953.accessType : "N",
//                                         "module":     "MD"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmWorkCenter953'),
//                                         "name":       lang.WORK_CENTER,
//                                         "url":        "app.codemaintenance.workcenter.workcenterquery",
//                                         "parentName": "app.codemaintenance.workcenter",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmWorkCenter953 ? this.userData.menuAccessMap.MDfrmWorkCenter953.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.DATA_RELATIONS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmContractToLocation953'),
//                                         "name":       lang.CONTRACT_TO_LOCATION,
//                                         "url":        "app.contracttolocationrelation.contracttolocationrelationquery",
//                                         "parentName": "app.contracttolocationrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmContractToLocation953 ? this.userData.menuAccessMap.MDfrmContractToLocation953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmContractToProgram953'),
//                                         "name":       lang.CONTRACT_TO_PROGRAM,
//                                         "url":        "app.contracttoprogramrelation.contracttoprogramrelationquery",
//                                         "parentName": "app.contracttoprogramrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmContractToProgram953 ? this.userData.menuAccessMap.MDfrmContractToProgram953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmDefectLocToDefect953'),
//                                         "name":       lang.DEFECT_LOCATION_TO_DEFECT,
//                                         "url":        "app.defectlocationtodefectrelation.defectlocationtodefectrelationquery",
//                                         "parentName": "app.defectlocationtodefectrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmDefectLocToDefect953 ? this.userData.menuAccessMap.MDfrmDefectLocToDefect953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmDefectToFactory953'),
//                                         "name":       lang.DEFECT_TO_FACTORY,
//                                         "url":        "app.defecttofactoryrelation.defecttofactoryrelationquery",
//                                         "parentName": "app.defecttofactoryrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmDefectToFactory953 ? this.userData.menuAccessMap.MDfrmDefectToFactory953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmFactoryToDefect953'),
//                                         "name":       lang.FACTORY_TO_DEFECT,
//                                         "url":        "app.factorytodefectrelation.factorytodefectrelationquery",
//                                         "parentName": "app.factorytodefectrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmFactoryToDefect953 ? this.userData.menuAccessMap.MDfrmFactoryToDefect953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmFactoryToOperation953'),
//                                         "name":       lang.FACTORY_TO_OPERATION,
//                                         "url":        "app.factorytooperationrelation.factorytooperationrelationquery",
//                                         "parentName": "app.factorytooperationrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmFactoryToOperation953 ? this.userData.menuAccessMap.MDfrmFactoryToOperation953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProcessToDefect953'),
//                                         "name":       lang.PROCESS_TO_DEFECT,
//                                         "url":        "app.processtodefectrelation.processtodefectrelationquery",
//                                         "parentName": "app.processtodefectrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmProcessToDefect953 ? this.userData.menuAccessMap.MDfrmProcessToDefect953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProgramToPlanAprovalRelation953'),
//                                         "name":       lang.PROGRAM_TO_PLAN_APPROVAL,
//                                         "url":        "app.programtoplanapprovalrelation.programtoplanapprovalrelationquery",
//                                         "parentName": "app.programtoplanapprovalrelation",
//                                         "accessType": this.getUserAccessTypeValue('MDfrmProgramToPlanAprovalRelation953')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProgramToProject953'),
//                                         "name":       lang.PROGRAM_TO_PROJECT,
//                                         "url":        "app.programtoprojectrelation.programtoprojectrelationquery",
//                                         "parentName": "app.programtoprojectrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmProgramToProject953 ? this.userData.menuAccessMap.MDfrmProgramToProject953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProjectToPlanApprovalRelation953'),
//                                         "name":       lang.PROJECT_TO_PLAN_APPROVAL,
//                                         "url":        "app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationquery",
//                                         "parentName": "app.masterdata.projecttoplanapprovalrelation",
//                                         "accessType": this.getUserAccessTypeValue('MDfrmProjectToPlanApprovalRelation953')
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProjectToProgram953'),
//                                         "name":       lang.PROJECT_TO_PROGRAM,
//                                         "url":        "app.projecttoprogramrelation.projecttoprogramrelationquery",
//                                         "parentName": "app.projecttoprogramrelation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmProjectToProgram953 ? this.userData.menuAccessMap.MDfrmProjectToProgram953.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.MASTER_DATA,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmCustomerMaster953') && !this.userData.restrictCustomer,
//                                         "name":       lang.CUSTOMER_MASTER,
//                                         "url":        "app.codemaintenance.customermaster.customermasterquery",
//                                         "parentName": "app.codemaintenance.customermaster",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmCustomerMaster953 ? this.userData.menuAccessMap.MDfrmCustomerMaster953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmDataSegments953'),
//                                         "name":       lang.DATA_SEGMENTS,
//                                         "url":        "app.datasegment.datasegmentquery",
//                                         "parentName": "app.datasegment",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmDataSegments953 ? this.userData.menuAccessMap.MDfrmDataSegments953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmDayOfWeek953'),
//                                         "name":       lang.DAY_OF_WEEK,
//                                         "url":        "app.dayofweek",
//                                         "parentName": "app.dayofweek",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmDayOfWeek953 ? this.userData.menuAccessMap.MDfrmDayOfWeek953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmItemMaster953'),
//                                         "name":       lang.ITEM_MASTER,
//                                         "url":        "app.itemmaster.itemmasterquery",
//                                         "parentName": "app.itemmaster",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmItemMaster953 ? this.userData.menuAccessMap.MDfrmItemMaster953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmManufacturer953'),
//                                         "name":       lang.MANUFACTURER,
//                                         "url":        "app.codemaintenance.manufacturer.manufacturerquery",
//                                         "parentName": "app.codemaintenance.manufacturer",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmManufacturer953 ? this.userData.menuAccessMap.MDfrmManufacturer953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmOperation953'),
//                                         "name":       lang.OPERATION_CODE,
//                                         "url":        "app.operationcode.operationcodequery",
//                                         "parentName": "app.operationcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmOperation953 ? this.userData.menuAccessMap.MDfrmOperation953.accessType : "N",
//                                         "module":     "MD"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmProject953'),
//                                         "name":       lang.PROJECT,
//                                         "url":        "app.codemaintenance.project.projectquery",
//                                         "parentName": "app.codemaintenance.project",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmProject953 ? this.userData.menuAccessMap.MDfrmProject953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmRepairOrders953'),
//                                         "name":       lang.REPAIR_ORDER,
//                                         "url":        "app.codemaintenance.repairorder.repairorderquery",
//                                         "parentName": "app.codemaintenance.repairorder",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmRepairOrders953 ? this.userData.menuAccessMap.MDfrmRepairOrders953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmRouting953'),
//                                         "name":       lang.ROUTING,
//                                         "url":        "app.masterdata.mdrouting.mdroutingquery",
//                                         "parentName": "app.masterdata.mdrouting",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmRouting953 ? this.userData.menuAccessMap.MDfrmRouting953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmStandardText953'),
//                                         "name":       lang.STANDARD_TEXT,
//                                         "url":        "app.codemaintenance.standardtext.standardtextquery",
//                                         "parentName": "app.codemaintenance.standardtext",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmStandardText953 ? this.userData.menuAccessMap.MDfrmStandardText953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('SNfrmSnBOM5') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.TRACEABLE_BOM,
//                                         "url":        "app.traceablebom.traceablebomquery",
//                                         "parentName": "app.traceablebom",
//                                         "accessType": this.userData && this.userData.menuAccessMap.SNfrmSnBOM5 ? this.userData.menuAccessMap.SNfrmSnBOM5.accessType : "N"
//                                     },
//                                     {
//                                         "name":       lang.WAREHOUSE,
//                                         "url":        "app.codemaintenance.warehouse.warehousequery",
//                                         "isVisible":  this.userCanViewPage('MDfrmWarehouse953'),
//                                         "parentName": "app.codemaintenance.warehouse",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmWarehouse953 ? this.userData.menuAccessMap.MDfrmWarehouse953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmWorkOrder953') && this.userData.businessUnitObj.buIsMasterBu == 'F',
//                                         "name":       lang.WORK_ORDER,
//                                         "url":        "app.masterdata.mdworkorder.woquery",
//                                         "parentName": "app.masterdata.mdworkorder",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmWorkOrder953 ? this.userData.menuAccessMap.MDfrmWorkOrder953.accessType : "N",
//                                         "module":     "MD"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmWorkOrderType953'),
//                                         "name":       lang.WORK_ORDER_TYPE,
//                                         "url":        "app.codemaintenance.workordertype.workordertypequery",
//                                         "parentName": "app.codemaintenance.workordertype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmWorkOrderType953 ? this.userData.menuAccessMap.MDfrmWorkOrderType953.accessType : "N"
//                                     }

//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.SAMPLE_SETUP,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmInspectionLevel953'),
//                                         "name":       lang.INSPECTION_LEVEL,
//                                         "url":        "app.codemaintenance.inspectionlevel.inspectionlevellist",
//                                         "parentName": "app.codemaintenance.inspectionlevel",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmInspectionLevel953 ? this.userData.menuAccessMap.MDfrmInspectionLevel953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmInspLevelToLotQty953'),
//                                         "name":       lang.INSPECTION_LEVEL_TO_LOT_QUANTITY_RELATION,
//                                         "url":        "app.riinspectionleveltolotqty.inspectionlevellist",
//                                         "parentName": "app.riinspectionleveltolotqty",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmInspLevelToLotQty953 ? this.userData.menuAccessMap.MDfrmInspLevelToLotQty953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmSampleMethod953'),
//                                         "name":       lang.SAMPLE_METHOD,
//                                         "url":        "app.codemaintenance.samplemethod.samplemethodlist",
//                                         "parentName": "app.codemaintenance.samplemethod",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmSampleMethod953 ? this.userData.menuAccessMap.MDfrmSampleMethod953.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmSampleMethodToSize953'),
//                                         "name":       lang.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION,
//                                         "url":        "app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizequery",
//                                         "parentName": "app.codemaintenance.samplemethodtosamplesize",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmSampleMethodToSize953 ? this.userData.menuAccessMap.MDfrmSampleMethodToSize953.accessType : "N"
//                                     }

//                                 ]
//                             },
//                             {
//                                 "name": lang.AUTOMATIC_SAMPLING,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmAdjustLevel953'),
//                                         "name":       lang.ADJUSTMENT_LEVELS,
//                                         "url":        "app.codemaintenance.sampleadjust.sampleadjustquery",
//                                         "parentName": "app.codemaintenance.sampleadjust",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmAdjustLevel953 ? this.userData.menuAccessMap.MDfrmAdjustLevel953.accessType : "N"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.POPUP,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGDllCodesMaint953'),
//                                         "name":       lang.POPUP_SETUP,
//                                         "url":        "app.codemaintenance.popupcodesetup",
//                                         "parentName": "app.codemaintenance",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGDllCodesMaint953 ? this.userData.menuAccessMap.MDfrmGDllCodesMaint953.accessType : "N"
//                                     }
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     getAdvProductQuality(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.ADVANCE_PRODUCT_QUALITY_PLANNING,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('APQfrmApqProcess1075'),
//                                         "name":       lang.ADV_PRODUCT_QUALITY,
//                                         "url":        "app.advproductquality.apqlist",
//                                         "parentName": "app.advproductquality",
//                                         "accessType": this.userData && this.userData.menuAccessMap.APQfrmApqProcess1075 ? this.userData.menuAccessMap.APQfrmApqProcess1075.accessType : "N",
//                                         "module":     "APQ"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('APQfrmApqTracking1076'),
//                                         "name":       lang.APQ_TRACKING,
//                                         "url":        "app.apqreports.apqtrackingreport",
//                                         "parentName": "app.apqreports",
//                                         "accessType": this.userData && this.userData.menuAccessMap.APQfrmApqTracking1076 ? this.userData.menuAccessMap.APQfrmApqTracking1076.accessType : "N",
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGCategoryCode953'),
//                                         "name":       lang.CATEGORY_CODE,
//                                         "url":        "app.codemaintenance.mdcategorycode.mdcategorycodequery",
//                                         "parentName": "app.codemaintenance.mdcategorycode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGCategoryCode953 ? this.userData.menuAccessMap.MDfrmGCategoryCode953.accessType : "N",
//                                         "module":     "APQ"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGTaskCodes953'),
//                                         "name":       lang.TASK_CODE,
//                                         "url":        "app.codemaintenance.mdtaskcode.mdtaskcodequery",
//                                         "parentName": "app.codemaintenance.mdtaskcode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGTaskCodes953 ? this.userData.menuAccessMap.MDfrmGTaskCodes953.accessType : "N",
//                                         "module":     "APQ"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     // {
//                                     //     "isVisible":  this.userCanViewPage('APQAccessKey'),
//                                     //     "name":       lang.APQ_PROCESS,
//                                     //     "url":        "app.....",
//                                     //     "parentName": "app.....",
//                                     //     "accessType": (this.userData.menuAccessMap.APQ ? this.userData.menuAccessMap.APQ.accessType : "N")
//                                     // }
//                                     {
//                                         "isVisible":  this.userCanViewPage('APQfrmApqVoid1079'),
//                                         "name":       lang.VOID_APQ,
//                                         "url":        "app.apqvoid.apqvoidquery",
//                                         "parentName": "app.apqvoid",
//                                         "accessType": this.userData && this.userData.menuAccessMap.APQfrmApqVoid1079 ? this.userData.menuAccessMap.APQfrmApqVoid1079.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('APQfrmApqTaskPlanTemplates1079'),
//                                         "name":       lang.TASK_PLAN_TEMPLATE,
//                                         "url":        "app.dmtaskplantemplate.dmtaskplantemplatequery",
//                                         "parentName": "app.dmtaskplantemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.APQfrmApqTaskPlanTemplates1079 ? this.userData.menuAccessMap.APQfrmApqTaskPlanTemplates1079.accessType : "N",
//                                         "module":     "APQ"
//                                     },

//                                     {
//                                         "isVisible":  this.userCanViewPage('APQfrmApqEscalation1079'),
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.apqescalation.apqescalationquery",
//                                         "parentName": "app.apqescalation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.APQfrmApqEscalation1079 ? this.userData.menuAccessMap.APQfrmApqEscalation1079.accessType : "N"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.MODULE_SETUP,
//                                 "li":   [
//                                     // {
//                                     //     "isVisible":  this.userCanViewPage('APQAccessKey'),
//                                     //     "name":       lang.APQ_PROCESS,
//                                     //     "url":        "app.....",
//                                     //     "parentName": "app.....",
//                                     //     "accessType": (this.userData.menuAccessMap.APQ ? this.userData.menuAccessMap.APQ.accessType : "N")
//                                     // }
//                                     {
//                                         "isVisible":  this.userCanViewPage('APQfrmApqType1080'),
//                                         "name":       lang.APQ_TYPE,
//                                         "url":        "app.apqtype.apqtypelist",
//                                         "parentName": "app.apqtype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.APQfrmApqType1080 ? this.userData.menuAccessMap.APQfrmApqType1080.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('APQfrmNotificationTemplate1080'),
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.apqnotificationtemplate",
//                                         "parentName": "app.apqnotificationtemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.APQfrmNotificationTemplate1080 ? this.userData.menuAccessMap.APQfrmNotificationTemplate1080.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('APQfrmApqPrcessReport1080'),
//                                         "name":       lang.APQ_PROCESS_REPORT_TYPE,
//                                         "url":        "app.apqprocessreporttype.apqprocessreporttypelist",
//                                         "parentName": "app.apqprocessreporttype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.APQfrmApqPrcessReport1080 ? this.userData.menuAccessMap.APQfrmApqPrcessReport1080.accessType : "N"
//                                     },
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     //TODO: Change url and parent for menu items
//     getChangeManagement(lang) {
//         let megaMenu = {
//             "megaMenu": {
//                 "heading":  lang.CHANGE_MANAGEMENT,
//                 "menuItem": [
//                     {
//                         "menuName": lang.PROCESS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmCmProcess1130'),
//                                         "name":       lang.CHANGE_MANAGEMENT,
//                                         "url":        "app.changemanagement.cmlist",
//                                         "parentName": "app.changemanagement",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmCmProcess1130 ? this.userData.menuAccessMap.CMfrmCmProcess1130.accessType : "N",
//                                         "module":     "CM"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.REPORTS,
//                         "ul":       [
//                             {
//                                 "li": [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmCmTracking1131'),
//                                         "name":       lang.CM_TRACKING,
//                                         "url":        "app.cmreports.cmtrackingreport",
//                                         "parentName": "app.cmreports",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmCmTracking1131 ? this.userData.menuAccessMap.CMfrmCmTracking1131.accessType : "N",
//                                         "module":     "CM"
//                                     }
//                                 ]
//                             }
//                         ]
//                     },
//                     {
//                         "menuName": lang.ADMINISTRATION,
//                         "ul":       [
//                             {
//                                 "name": lang.CODE_MAINTENANCE,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('MDfrmGCategoryCode953'),
//                                         "name":       lang.CATEGORY_CODE,
//                                         "url":        "app.codemaintenance.mdcategorycode.mdcategorycodequery",
//                                         "parentName": "app.codemaintenance.mdcategorycode",
//                                         "accessType": this.userData && this.userData.menuAccessMap.MDfrmGCategoryCode953 ? this.userData.menuAccessMap.MDfrmGCategoryCode953.accessType : "N",
//                                         "module":     "CM"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmChangeClassification1133'),
//                                         "name":       lang.CHANGE_CLASSIFICATION,
//                                         "url":        "app.codemaintenance.changeclassification.changeclassificationquery",
//                                         "parentName": "app.codemaintenance.changeclassification",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmChangeClassification1133 ? this.userData.menuAccessMap.CMfrmChangeClassification1133.accessType : "N",
//                                         "module":     "CM"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmChangeDisposition1133'),
//                                         "name":       lang.CHANGE_DISPOSITION,
//                                         "url":        "app.codemaintenance.changedisposition.changedispositionquery",
//                                         "parentName": "app.codemaintenance.changedisposition",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmChangeDisposition1133 ? this.userData.menuAccessMap.CMfrmChangeDisposition1133.accessType : "N",
//                                         "module":     "CM"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmChangePriority1133'),
//                                         "name":       lang.CHANGE_PRIORITY,
//                                         "url":        "app.codemaintenance.changepriority.changepriorityquery",
//                                         "parentName": "app.codemaintenance.changepriority",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmChangePriority1133 ? this.userData.menuAccessMap.CMfrmChangePriority1133.accessType : "N",
//                                         "module":     "CM"
//                                     }
//                                 ]
//                             },
//                             {
//                                 "name": lang.GENERAL,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmCmEscalation1134'),
//                                         "name":       lang.ESCALATION,
//                                         "url":        "app.cmescalation.cmescalationquery",
//                                         "parentName": "app.cmescalation",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmCmEscalation1134 ? this.userData.menuAccessMap.CMfrmCmEscalation1134.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmCmTaskPlanTemplate1134'),
//                                         "name":       lang.TASK_PLAN_TEMPLATE,
//                                         "url":        "app.dmtaskplantemplate.dmtaskplantemplatequery",
//                                         "parentName": "app.dmtaskplantemplate",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmCmTaskPlanTemplate1134 ? this.userData.menuAccessMap.CMfrmCmTaskPlanTemplate1134.accessType : "N",
//                                         "module":     "CM"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmVoidCm1134'),
//                                         "name":       lang.VOID_CM,
//                                         "url":        "app.cmvoid.cmvoidquery",
//                                         "parentName": "app.cmvoid",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmVoidCm1134 ? this.userData.menuAccessMap.CMfrmVoidCm1134.accessType : "N"
//                                     },

//                                 ]
//                             },
//                             {
//                                 "name": lang.MODULE_SETUP,
//                                 "li":   [
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmCmType1135'),
//                                         "name":       lang.CM_TYPE,
//                                         "url":        "app.cmtype.cmtypelist",
//                                         "parentName": "app.cmtype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmCmType1135 ? this.userData.menuAccessMap.CMfrmCmType1135.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmCmProcessReportType1135'),
//                                         "name":       lang.CM_PROCESS_REPORT_TYPE,
//                                         "url":        "app.cmprocessreporttype.cmprocessreporttypelist",
//                                         "parentName": "app.cmprocessreporttype",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmCmProcessReportType1135 ? this.userData.menuAccessMap.CMfrmCmProcessReportType1135.accessType : "N"
//                                     },
//                                     {
//                                         "isVisible":  this.userCanViewPage('CMfrmCmNotificationTemplate1135'),
//                                         "name":       lang.NOTIFICATION_TEMPLATE,
//                                         "url":        "app.cmnotificationtemplate",
//                                         "parentName": "app",
//                                         "accessType": this.userData && this.userData.menuAccessMap.CMfrmCmNotificationTemplate1135 ? this.userData.menuAccessMap.CMfrmCmNotificationTemplate1135.accessType : "N"
//                                     },
//                                 ]
//                             }
//                         ]
//                     }
//                 ]
//             }
//         };
//         return megaMenu;
//     }

//     selectAssetTypeStockRoom () {
//         angular.element('#assetTypeStockRoomSelect').modal('show');
//         this.updateGtFlag = false;
//         openAssetTypeStockRoomSelect(this);
//     }

//     updateAssetTypeStockRoom () {
//         this.updateGtFlag = true;
//         openAssetTypeStockRoomSelect(this, true);
//     }

//     // getStockRoomLocation(updateGtFlag = false) {
//     //     this.gtStockRoomListWithDups = [];
//     //     let gtStockRoomList = [];
//     //     let request = {
//     //         "businessUnit": this.userData.businessUnit
//     //     };
//     //     return this.dataService.getToolTypeToStockRoom(request)
//     //         .then(data => {
//     //             if (data.data.message) {
//     //                 this.$state.go('error', { "data": data.data.message });
//     //             } else {
//     //                 this.gtStockRoomListWithDups = data.data.gtAccess; // list of AcGtAccess records
//     //                 this.stockRoomMap = {};
//     //                 for (let i = 0; i < this.gtStockRoomListWithDups.length; i++) {
//     //                     let key = this.gtStockRoomListWithDups[i].gtype + this.gtStockRoomListWithDups[i].stockRoom;
//     //                     if (!this.stockRoomMap[key]) {
//     //                         this.stockRoomMap[key] = [];
//     //                         gtStockRoomList.push(this.gtStockRoomListWithDups[i]);
//     //                         this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
//     //                     } else {
//     //                         this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
//     //                     }
//     //                 }
//     //                 for (let i = 0; i < gtStockRoomList.length; i++) {
//     //                     let groupKey = gtStockRoomList[i].gtype + gtStockRoomList[i].stockRoom;
//     //                     gtStockRoomList[i].gtsnGroup = this.stockRoomMap[groupKey];
//     //                 }
//     //                 this.gtStockRoomList = gtStockRoomList;
//     //                 if (this.gtStockRoomList.length == 0) {
//     //                     angular.element('#megaMenu').modal('hide');
//     //                     // this.warningMessage = this.vari[0].NO_ASSET_TYPES_FOR_SEC_GRPS;
//     //                     // angular.element('#warningMessageAMIAccess').modal('show');
//     //                     this.disableGT = true;
//     //                 } else if (this.gtStockRoomList.length == 1) {
//     //                     this.selectedStockRoom = this.gtStockRoomList[0];
//     //                     this.loadMenuItemAccessByStockRoom(updateGtFlag);
//     //                 } else {
//     //                     if (this.loadGtAllAccessItem) {
//     //                         this.loadGtAllAccessItem = false;
//     //                         this.loadAllGtAccessTypeOnceToCheckAccess();
//     //                     }
//     //                 }
//     //             }
//     //         });
//     // }

//     loadAllGtAccessTypeOnceToCheckAccess() {
//         this.gtMenuItemArray = [];
//         let menuAccessArray = [];
//         this.gtStockRoomList.forEach((stockRel) =>{
//             menuAccessArray.push(this.getGtMenuItemAccess(stockRel));
//         });
//         let self = this;
//         Promise.all( menuAccessArray ).then( function () {
//             if (self.gtMenuItemArray.length > 0) {
//                 self.disableGT = false;
//             } else {
//                 self.disableGT = true;
//             }
//         } );
//     }

//     getGtMenuItemAccess(selectedStockRoom) {
//         var deferred = this.$q.defer();
//         let request = {
//             "businessUnit": this.userData.businessUnit,
//             "gtsnGroup":    selectedStockRoom.gtsnGroup
//         };
//         return this.dataService.getGtMenuItemAccess(request)
//             .then(data => {
//                 if (!data.data.message && Object.keys(data.data.menuItemAccess).length > 0) {
//                     this.gtMenuItemArray.push(data.data.menuItemAccess);
//                 }
//                 deferred.resolve([]);
//             });
//     }

//     assetTypeStockRoomSelectGridClickOK (gtStockRoom, gtStockRoomList) {
//         this.selectedStockRoom = gtStockRoom;
//         this.gtStockRoomList = gtStockRoomList;
//         this.userData.gtData = this.userData.gtData ? this.userData.gtData : {};
//         this.userData.gtData.stockRoomList = this.gtStockRoomList;
//         if (this.gtStockRoomList && this.gtStockRoomList.length > 0 && this.loadGtAllAccessItem) {
//             this.loadGtAllAccessItem = false;
//             this.loadAllGtAccessTypeOnceToCheckAccess();
//         }
//         if (this.selectedStockRoom) {
//             this.userData.gtData.gtype = this.selectedStockRoom.gtype;
//             this.userData.gtData.stockRoom = this.selectedStockRoom.stockRoom;
//             this.userData.gtData.gtTypeDesc = this.selectedStockRoom.gtTypeDesc;
//             this.userData.gtData.stockRoomDesc = this.selectedStockRoom.stockRoomDesc;
//             // this.userData.gtData.gtPwadmin = null;
//             this.updateMenuAccessMapForGt(this.selectedStockRoom, this.updateGtFlag);
//             this.updatePwAdminForGt();
//             this.dataService.getUser().setUserData(this.userData);
//             this.getUserFavorites();
//         }
//     }

//     updatePwAdminForGt() {
//         let params = {};
//         params.businessUnit = this.userData.businessUnit;
//         params.gtype = this.userData.gtData.gtype;
//         params.stockRoom = this.userData.gtData.stockRoom;
//         return this.dataService.getGtPwadmin(params).then(data => {
//             $log.info("updatePwAdminForGt: ", data);
//             if (data.data.message) {
//                 this.$state.go('error', { "data": data.data.message });
//             } else {
//                 this.userData.gtData.gtPwadmin = data.data.gtPwadmin;
//                 this.dataService.getUser().setUserData(this.userData);
//             }
//         });
//     }

//     updateMenuAccessMapForGt(selectedStockRoom, updateGtFlag) {
//         let request = {
//             "businessUnit": this.userData.businessUnit,
//             "gtsnGroup":    selectedStockRoom.gtsnGroup
//         };
//         return this.dataService.getGtMenuItemAccess(request)
//             .then(data => {
//                 if (data.data.message) {
//                     this.$state.go('error', { "data": data.data.message });
//                 } else {
//                     this.gtMenuItemAccess = data.data.menuItemAccess;
//                     this.userData.gtData.gtAccessMap = data.data.menuItemAccess;
//                     this.megaMenuItem = this.getGageTool(this.vari[0]);
//                     this.dataService.getUser().setUserData(this.userData);
//                     if (updateGtFlag) {
//                         this.disableGT = !(this.getActiveMenuObjForMegaMennPerModule(this.megaMenuItem).activeMenus > 0);
//                     }
//                     // Object.assign(this.userData.menuAccessMap, data.data.menuItemAccess); //Merge in current user data???
//                 }
//             });
//     }

//     getActiveMenuObjForMegaMennPerModule(megaMenuItemObj) {
//         let activeMenus = 0;
//         let singleActiveMenuPath = "";
//         let singleActiveMenuAccessType = "";
//         let singleActiveMenuModule = "";
//         if (megaMenuItemObj.megaMenu) {
//             for (let i = 0; i < megaMenuItemObj.megaMenu.menuItem.length; i++) {
//                 for (let j = 0; megaMenuItemObj.megaMenu.menuItem[i].ul && j < megaMenuItemObj.megaMenu.menuItem[i].ul.length; j++) {
//                     for (let k = 0; megaMenuItemObj.megaMenu.menuItem[i].ul[j].li && k < megaMenuItemObj.megaMenu.menuItem[i].ul[j].li.length; k++) {
//                         if (megaMenuItemObj.megaMenu.menuItem[i].ul[j].li[k].isVisible) {
//                             activeMenus++;
//                             singleActiveMenuPath = megaMenuItemObj.megaMenu.menuItem[i].ul[j].li[k].url;
//                             if (megaMenuItemObj.megaMenu.menuItem[i].ul[j].li[k].accessType) {
//                                 singleActiveMenuAccessType = megaMenuItemObj.megaMenu.menuItem[i].ul[j].li[k].accessType;
//                             }
//                             if (megaMenuItemObj.megaMenu.menuItem[i].ul[j].li[k].module) {
//                                 singleActiveMenuModule =  megaMenuItemObj.megaMenu.menuItem[i].ul[j].li[k].module;
//                             }
//                         }
//                     }
//                 }
//             }
//         }
//         let activeMenuObj = {
//             "activeMenus":                activeMenus,
//             "singleActiveMenupath":       activeMenus == 1 ? singleActiveMenuPath : "",
//             "singleActiveMenuAccessType": activeMenus == 1 ? singleActiveMenuAccessType : "",
//             "singleActiveMenuModule":     activeMenus == 1 ? singleActiveMenuModule : ""
//         };
//         return activeMenuObj;
//     }

//     isModuleEnabled(moduleName) {
//         var moduleEnabled = this.userData.clientModuleList.filter(obj => {
//             return (obj.name === moduleName && obj.enabled);
//         });
//         return moduleEnabled.length > 0;
//     }

//     updateMotdStockRoomList(motdList) {
//         motdList.forEach(motd => {
//             if (motd.gMotdExt && motd.gMotdExt.appliesToGtStockRooms && motd.gMotdExt.appliesToGtStockRooms.length > 0) {
//                 motd.gtStockRoomList = motd.gMotdExt.appliesToGtStockRooms.split(",");
//             }
//         });
//         return motdList;
//     }

//     checkMotd(toState, fromState) {
//         //get Message of the day total list
//         let modList = [];
//         if (this.userData == undefined) {
//             if (this.dataService && this.dataService.getUser() && this.dataService.getUser().getUserData()) {
//                 modList = this.dataService.getUser().getUserData().motdList;
//                 //this.submitLANG();
//                 //this.vari = this.dataService.returnLanguage();
//             } else {
//                 //transefer state return because no data is setup yet
//                 return;
//             }
//         } else {
//             modList = this.userData.motdList;
//         }

//         modList = this.updateMotdStockRoomList(modList);

//         // extract list of going to state
//         if (toState.name == "app.dashboard" || fromState.name == "app.transfer") {
//             if ((this.openedModules.filter(row => row === "DASH")).length == 0) {
//                 modList = modList.filter(row => row.readEveryLogin === "T");
//                 this.openedModules.push("DASH");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && toState.name == "app.documentviewer.documentviewerquery") {
//             if ((this.openedModules.filter(row => row === "DM_VIEWER")).length == 0) {
//                 modList = modList.filter(row => row.appliesToDmv === "T");
//                 this.openedModules.push("DM_VIEWER");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getAccessControl(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "AC")).length == 0) {
//                 modList = modList.filter(row => row.appliesToAc === "T");
//                 this.openedModules.push("AC");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getAuditManagement(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "AM")).length == 0) {
//                 modList = modList.filter(row => row.appliesToAm === "T");
//                 this.openedModules.push("AM");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getCorrectiveAction(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "CA")).length == 0) {
//                 modList = modList.filter(row => row.appliesToCa === "T");
//                 this.openedModules.push("CA");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getComplaintHandling(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "CH")).length == 0) {
//                 modList = modList.filter(row => row.appliesToCh === "T");
//                 this.openedModules.push("CH");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getDocumentManagement(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "DM")).length == 0) {
//                 modList = modList.filter(row => row.appliesToDm === "T");
//                 this.openedModules.push("DM");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && this.selectedStockRoom && this.selectedStockRoom.gtype && (this.buildFavoritesMenu(this.getGageTool(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             let gtModuleKey = "GT#" + this.selectedStockRoom.acGtsn;
//             if ((this.openedModules.filter(row => row ===  gtModuleKey)).length == 0) {
//                 modList = modList.filter(row => row.appliesToGt === "T"
//                     && (lodash.get(row, "gtStockRoomList", []).length == 0
//                         || row.gtStockRoomList.includes(this.selectedStockRoom.acGtsn.toString())));
//                 this.openedModules.push(gtModuleKey);
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getInProcessInspection(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "IP")).length == 0) {
//                 modList = modList.filter(row => row.appliesToIp === "T");
//                 this.openedModules.push("IP");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getNonconformance(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "NC")).length == 0) {
//                 modList = modList.filter(row => row.appliesToNc === "T");
//                 this.openedModules.push("NC");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getReceivingInspection(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "RI")).length == 0) {
//                 modList = modList.filter(row => row.appliesToRi === "T");
//                 this.openedModules.push("RI");
//             } else {
//                 modList = [];
//             }
//         // } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getRiskManagement(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//         //     if ((this.openedModules.filter(row => row === "RSK")).length == 0) {
//         //         modList = modList.filter(row => row.appliesToRsk === "T");
//         //         this.openedModules.push("RSK");
//         //     } else {
//         //         modList = [];
//         //     }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getShopFloorExecution(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "SFE")).length == 0) {
//                 modList = modList.filter(row => row.appliesToSfe === "T");
//                 this.openedModules.push("SFE");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getConfigurationManagement(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "SN")).length == 0) {
//                 modList = modList.filter(row => row.appliesToSn === "T");
//                 this.openedModules.push("SN");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getStatisticalProcessControl(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "SPC")).length == 0) {
//                 modList = modList.filter(row => row.appliesToSpc === "T");
//                 this.openedModules.push("SPC");
//             } else {
//                 modList = [];
//             }
//             // } else if ((this.buildFavoritesMenu(this.(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             //     if ((this.openedModules.filter(row => row === "SPR")).length == 0) {
//             //         modList = modList.filter(row => row.appliesToSpr === "T");
//             //         this.openedModules.push("SPR");
//             //     } else {
//             //         modList = [];
//             //     }
//         } else if ((this.buildFavoritesMenu(this.getSupplierManagement(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "SR")).length == 0) {
//                 modList = modList.filter(row => row.appliesToSr === "T");
//                 this.openedModules.push("SR");
//             } else {
//                 modList = [];
//             }
//         } else if ((this.buildFavoritesMenu(this.getAdvProductQuality(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "APQ")).length == 0) {
//                 modList = modList.filter(row => row.gMotdExt.appliesToApq === "T");
//                 this.openedModules.push("APQ");
//             } else {
//                 modList = [];
//             }
//         } else if ((this.buildFavoritesMenu(this.getRiskManagement(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "RSK")).length == 0) {
//                 modList = modList.filter(row => row.gMotdExt.appliesToRsk === "T");
//                 this.openedModules.push("RSK");
//             } else {
//                 modList = [];
//             }
//         } else if ((this.buildFavoritesMenu(this.getFailureModeEffects(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "FME")).length == 0) {
//                 modList = modList.filter(row => row.gMotdExt.appliesToFme === "T");
//                 this.openedModules.push("FME");
//             } else {
//                 modList = [];
//             }
//         } else if ((this.buildFavoritesMenu(this.getTrainingManagement(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "TM")).length == 0) {
//                 modList = modList.filter(row => row.appliesToTm === "T");
//                 this.openedModules.push("TM");
//             } else {
//                 modList = [];
//             }
//         } else if (this.userData != undefined && (this.buildFavoritesMenu(this.getChangeManagement(this.vari[0]).megaMenu.menuItem).filter(row => row.url === toState.name).length > 0)) {
//             if ((this.openedModules.filter(row => row === "CM")).length == 0) {
//                 modList = modList.filter(row => row.gMotdExt.appliesToCm === "T");
//                 this.openedModules.push("CM");
//             } else {
//                 modList = [];
//             }
//         } else {
//             modList = [];
//         }

//         //commenting it out because popTheMotdPopUp is now migrated to angular.
//         //uncomment it when can use migrated popTheMotdPopUp.

//         //if list still exists desplay
//         // if (modList.length > 0) {
//         //     this.motdPopUpLoaded = true;
//         //     setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
//         //         angular.element('#popMotdModal').modal('show');
//         //         popTheMotdPopUp(this, modList);
//         //     }, 0);
//         // }
//     }

//     getEditorConfigBuConfig() {
//         let self = this;
//         let editorConfig = this.getDefaultHtmlEditorConfig();
//         editorConfig.height = '100%';
//         editorConfig.readOnly = 'true'; // Readonly parms or function
//         editorConfig.bindingOptions = {
//             "value":    'vm.buHomeScreenComment',
//             "readOnly": 'true',  // Readonly parms or function
//             "disabled": 'false'
//         };
//         editorConfig.onInitialized = function(e) {
//             var htmlEditor = e.component;
//             // const Link = htmlEditor.get("formats/link");
//             // class PrefixLink extends Link {
//             //     static sanitize(url) {
//             //         let newUrl = super.sanitize(url, this.PROTOCOL_WHITELIST) ? (url.includes('https://') ? url : `https://${url}`) : this.SANITIZED_URL;
//             //         return newUrl;
//             //     }
//             // }
//             // htmlEditor.register({ "formats/link": PrefixLink });
//             var Link = htmlEditor.get("formats/link");
//             var builtInFunc = Link.sanitize;
//             Link.sanitize = function customSanitizeLinkInput(linkValueInput) {
//                 var val = linkValueInput;

//                 // do nothing, since this implies user's already using a custom protocol
//                 if (/^\w+:/.test(val));
//                 else if (!/^https?:/.test(val))
//                     val = "http://" + val;

//                 return builtInFunc.call(this, val); // retain the built-in logic
//             };
//         };
//         return editorConfig;
//     }

//     linkMenuClicked(eleId) {
//         $("*").removeClass("bold-main-menu");
//         $("#" + eleId).addClass("bold-main-menu");
//     }

//     startSessionTimoutCountdown() {
//         this.sessionTimoutCounter = 30;
//         //        this.$scope.$apply();
//         this.sessionTimoutCountdown();
//     }

//     sessionTimoutCountdown() {
//         let self = this;
//         // self.$scope.$apply();
//         if (self.sessionTimoutCounter > 0) {
//             this.timeout(function() {
//                 self.sessionTimoutCounter--;

//                 self.sessionTimoutCountdown(self);
//             }, 1000);
//         } else if (self.sessionTimoutCounter == 0) {
//             self.logout(false);
//         }
//     }

//     multiOpClockModalClickYes() {
//         this.sfePreventionCheckOverMethod();
//     }

//     multiOpClockModalClickNo() {
//         this.sfePreventionCheckOverMethod();
//     }

//     checkForSfeClockOnPrevention() {
//         // check if we are clocked in
//         let clockOnRecParam = {
//             "loginId":      this.userData.loginId,
//             "businessUnit": this.userData.businessUnit,
//             "transactType": "I"
//         };
//         return this.dataService.getSfeMultipleOperationClockOnWarningData(clockOnRecParam).then(data => {
//             $log.info('getClockState: ', data);
//             if (data.data.message) {
//                 self.warningMessage = data.data.message;
//                 angular.element('#warningMess').modal('show');
//             } else if (data.data.sfeClockData && data.data.sfeClockData.length > 0) {
//                 openMultiOpClockWarningModal(this, data.data.sfeClockData);
//             } else {
//                 this.sfePreventionCheckOverMethod();
//             }
//         });
//     }

//     sfePreventionCheckOverMethod() {
//         if (this.sfePreventCheckFrom == "logout") {
//             this.actuallyLogout(true);
//         } else if (this.sfePreventCheckFrom == "changeBu") {
//             this.changeBU();
//         }
//     }

//     loginButtonClick() {
//         window.location.replace("login.html");
//     }

//     openApplicationHelp() {
//         let helpDocRoot = "../../tipqa-help";
//         if (this.userData.businessUnitObj.webHelpRootDir && this.userData.businessUnitObj.webHelpRootDir.includes("tipqa-help")) {
//             helpDocRoot = this.userData.businessUnitObj.webHelpRootDir;
//         }
//         if (!environment.production) {
//             helpDocRoot = environment.nonProductionHelpDocRoot;
//         }
//         window.open(helpDocRoot + '/helpDoc/WHP/Default.htm', '_blank');
//     }

//     openClockOnOffModal() {
//         this.setInfoForExternalDataSend();
//         this.getPwadmin().then(() => {
//             this.domain.sfePwAdmin = this.sfePwadmin;
//             runMultiClock(this, true, true);
//         });
//     }

//     setInfoForExternalDataSend() {
//         this.domain.selectedWorkOrderData = this.dataService.getSelectedWorkOrderData();
//         this.domain.currentOperationInfo = this.dataService.getCurrentOperationInfo();
//         this.domain.originalOperationGridData = this.dataService.getOriginalOperationGridData();
//         this.domain.sfeOperationQuickGridData = this.dataService.getSfeOperationQuickGridData();
//         //The clock controller expects the following varaibles to be available as domain varaible instead of a property of work order data
//         this.domain.selectedWoHasLessSerialThanOrderQty = this.domain.selectedWorkOrderData ? this.domain.selectedWorkOrderData.selectedWoHasLessSerialThanOrderQty : null;
//         this.domain.getPreventionMessageForLessSerialOnAWorkOrder = this.domain.selectedWorkOrderData ? this.domain.selectedWorkOrderData.getPreventionMessageForLessSerialOnAWorkOrder : null;
//     }

//     getPwadmin() {
//         let params = {
//             "loginId":      this.userData.loginId,
//             "businessUnit": this.userData.businessUnit
//         };
//         return this.dataService.getSFEPwAdmin(params).then(data => {
//             if (data.data.message) {
//                 this.warningMessage = data.data.message;
//                 angular.element('#warningMess').modal('show');
//             } else {
//                 this.sfePwadmin = data.data.sfePwAdmin;
//             }
//         });
//     }

//     getSFELoadURL() {
//         let sfeLoadUrl = null;
//         let menuList = getSFEMenuList(this);
//         let menuItem = lodash.get(menuList, 'megaMenu.menuItem');
//         if (!this.isNullOrUndefined(menuItem)) {
//             sfeLoadUrl = this.getSFEUrlFromSFEMenuItem(menuItem);
//         }
//         return sfeLoadUrl;
//     }
// }

// export default AppController;

// // We are exporting this method to use it from transfer.controller.js
// // to get Shop Floor Menu Item list in transfer
// export function getSFEMenuList(parentScope) {
//     context.userData = parentScope.userData;
//     return context.getShopFloorExecution(parentScope.vari[0]);
// }

// // Return the global $q
// export function getQ() {
//     return context.$q;
// }

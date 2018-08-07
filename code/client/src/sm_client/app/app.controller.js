// LINT_TAG B08A0375F5E00A8174F20B475206E8A109FEC7104C39D82241F636E6C9E8DB16
'use strict';
import $log from 'hlog';
import ComponentController from './components/components.controller';
import GridController from './components/grid/grid.controller';
import TreeListController from './components/treeList/treeList.controller';
import { openOperationFindForm } from './components/common/operationFindForm/operationFindForm.controller';
import lodash from 'lodash';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from './components/grid/grid.controller';
const REST = new WeakMap(); //TODO: rename this to dataservice, like in the other controllers.

class AppController extends ComponentController {
    constructor ( $scope, $state, userService, dataService, $stateParams, $q, domain, $timeout, $element, $rootScope ) {
        $( '#dropdownAnchor' ).dropdown();
        super( 'app', dataService, $state, $q, $scope );
        REST.set( this, dataService );
        this.dataService = dataService;
        //alert(dataService.returnLanguage());
        this.domain = domain;
        this.$scope = $scope;
        this.newBU;
        this.frcPasswordChange = false;
        this.setURL = function ( path ) {
            console.log( "set_url=", path );
            this.$state.go( path ); //'app.woList'
        };
        var self = this;
        this.megaMenuItem = {};
        this.recursiveSelectionEnabled = false;
        this.treeViewListGridContainer = 'treeViewListGridContainer';
        this.menu = [
            { "value": "AC", "name": "AC" },
            { "value": "AM", "name": "AM" },
            { "value": "CA", "name": "CA" },
            { "value": "CH", "name": "CH" },
            { "value": "DM", "name": "DM" },
            { "value": "GT", "name": "GT" },
            { "value": "IP", "name": "IP" },
            { "value": "NC", "name": "NC" },
            { "value": "SN", "name": "SN" },
            { "value": "SPC", "name": "SPC" },
            { "value": "SPR", "name": "SPR" },
            { "value": "SM", "name": "SM" },
            { "value": "TM", "name": "TM" }
        ];
        this.favorite = {};
        this.selectedFavoriteMenu = [];

        this.$scope.$watch( 'selectedMenu', function () {
            console.log( $scope.selectedMenu );
            switch ( $scope.selectedMenu.value ) {
                case 'AC': {
                    self.dmTreeGridList = self.favorite.acMenu;
                    break;
                } case 'AM': {
                    self.dmTreeGridList = self.favorite.amMenu;
                    break;
                } case 'CA': {
                    self.dmTreeGridList = self.favorite.caMenu;
                    break;
                } case 'CH': {
                    self.dmTreeGridList = self.favorite.chMenu;
                    break;
                } case 'DM': {
                    self.dmTreeGridList = self.favorite.dmMenu;
                    break;
                } case 'GT': {
                    self.dmTreeGridList = self.favorite.gtMenu;
                    break;
                }
                case 'IP': {
                    self.dmTreeGridList = self.favorite.ipMenu;
                    break;
                }
                case 'NC': {
                    self.dmTreeGridList = self.favorite.ncMenu;
                    break;
                }
                case 'SN': {
                    self.dmTreeGridList = self.favorite.snMenu;
                    break;
                }
                case 'SPC': {
                    self.dmTreeGridList = self.favorite.spcMenu;
                    break;
                }
                case 'SPR': {
                    //SPR – Software Problem Reporting
                    //self.dmTreeGridList = self.favorite.sprMenu;
                   // break;
                }
                case 'SM': {
                    self.dmTreeGridList = self.favorite.smMenu;
                    break;
                }
                case 'TM': {
                    self.dmTreeGridList = self.favorite.tmMenu;
                    break;
                }
                default: {
                    self.dmTreeGridList = self.favorite.acMenu;
                }
            }
            self.userCanEditFavorites = true;
            self.treeListOptions = self.getTreeListGridConfig();
        } );

        this.isManageFavorites = false;
        this.isFavorite = false;
        this.isMegaMenu = false;
        this.isSelectFavoriteModalOpen = false;

        this.tipQaVersion = "";
        this.userService = userService;
        this.loginId;
        this.password;
        this.newpassword;
        this.confirmpassword;
        this.message;
        this.error;
        this.hasSelectedSerials = false;
        this.hasSerials = false;
        this.hasOnlyOneSerials = false;
        this.enableAutoSelected = false;
        this.isAllSelectedButton = false;
        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;
        this.allowSubmit = false;
        this.ShowDashboard = false;
        this.ClockOffCompletingSFEOP = false;
        this.vari;
        this.numberOfPagesSN;
        this.selectedSerialNumbers = [];
        this.workOrderData = "";
        this.selectedLang;
        this.MRUData;
        this.isSelectedBU = false;
        this.vari = [ {} ];
        this.languageArray = [];
        this.languageCodeArray = [];
        this.companyName;
        this.vari[0].WORK_ORDER = "LOADING...";
        this.vari[0].PART_NUMBER = "LOADING...";
        this.vari[0].ORDER_QTY = "LOADING...";
        this.vari[0].OPERATION = "LOADING...";
        this.vari[0].STEP = "LOADING...";
        this.vari[0].SUB_STEP = "LOADING...";
        this.vari[0].NONCONFORMANCE = "LOADING...";
        this.vari[0].TRACEABLE_CONFIGURATION = "LOADING...";
        this.vari[0].IP_INSPECTION = "LOADING...";
        this.vari[0].WO_STATUS = "LOADING...";
        this.vari[0].SELECT_LANGUAGE = "LOADING...";
        this.vari[0].SELECT_BUSINESS_UNIT = "LOADING...";
        this.vari[0].CHANGE_PASSWORD = "LOADING...";
        this.vari[0].LOGOUT = "LOADING..";
        this.vari[0].WORKLIST = "LOADING...";
        this.vari[0].SERIAL_NUMBERS = "LOADING...";
        this.headerBusinessUnitImage;
        this.userObj = {};
        this.allowDashboardConfig = false;
        this.buHomeScreenAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.waitForUserData = () =>{
            if ( typeof ( this.dataService.getUser() ) == 'object' ) {
                //variable exists, do what you want
                this.userData = this.dataService.getUser().getUserData();

                this.vari = this.dataService.returnLanguage();

                if ( !this.vari ) {
                    this.initLanguage( $timeout );
                }
                this.userData.listOfDashboardQueries = this.normalizeSQMDashboardQueries( this.userData.sqmdashboardQueries );
                this.allowDashboardConfig = ( this.userData.consolidatedSecurityGroup.allowDashboardConfig == "T" );
                this.buHomeScreenAttachSettings.canInsertAttachment = ( this.userData.businessUnitObj.attachmentInsert == "T" );
                this.buHomeScreenAttachSettings.maxAttachmentSize = this.userData.setupObj.maxAttachmentSize;
                this.buHomeScreenAttachSettings.allowProprietary = ( this.userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T" );
                this.buHomeScreenAttachSettings.canShowProprietary = ( this.userData.businessUnitObj.proprietaryAttachments == "T" );
                this.buHomeScreenAttachSettings.businessUnit = this.userData.businessUnit;
                $scope.$apply();
            } else {
                //If userData does not returned from the server try again
                setTimeout( this.waitForUserData, 1000 );
            }
        };
        this.waitForUserData();
        // TODO - Enable this code
        // this.fetchAllDashboardQueries();

        // this.waitForUserData = () =>{
        //     if((!this.userData.menuAccessMap.PSfrmNcProcess65 && this.userData.restrictSupplier) ||  (!this.userData.menuAccessMap.NCfrmNcProcess65 && (this.userData.isWebAdmin || !this.userData.restrictSupplier))){

        //     }
        // }
        // this.isSFS = false;
        // $timeout(function(){self.setInitialData();self.setHeaderFooterInfo();},10000);
        Layout.init();
        this.dropdownSettings = {
            "scrollableHeight": '300px',
            "scrollable":       true,
            "enableSearch":     true,
            "displayProp":      'language',
            "idProp":           'langLocale'
        };

        this.normalizeSQMDashboardQueries = ( sqmdashboardQueries ) => {
            var dashboardQueries = [];
            try {
                if ( sqmdashboardQueries && sqmdashboardQueries.length ) {
                    dashboardQueries = sqmdashboardQueries.map( item => {
                        return JSON.parse( item.queryDetails );
                    } );
                }
            } catch ( e ) {
                // do nothing.. this is added because JSON.parse() can throw exception if the data is inappropriate
            }
            return dashboardQueries;
        };

        this.setInitialData = () =>{
            this.MRUData = this.dataService.getMRU().workorder;
            this.vari = this.dataService.returnLanguage();
            $( "#txtworkOrder" ).removeAttr( "readonly" );
            $( "#refreshImage" ).removeClass( "inactiveLink" );
        };

        this.setHeaderFooterInfo = () =>{
            this.headerBusinessUnitImage = this.dataService.getUser().getUserData().businessUnitObj.reportHeaderImage ? "data:image/jpg;base64," + this.dataService.getUser().getUserData().businessUnitObj.reportHeaderImage : "images/default.png";
            this.userObj.loginId = this.dataService.getUser().getUserData().loginId;
            this.userObj.businessUnit = this.dataService.getUser().getUserData().businessUnitObj.businessUnit;
            this.userObj.businessUnitDesc = this.dataService.getUser().getUserData().businessUnitObj.businessUnitDesc;
            this.companyName = this.dataService.getUser().getUserData().businessUnitObj.businessName;
        };

        //this.loginId = super.getUser().getUserData().loginId;  uncomment when log in done
        //this.BU = super.getUser().getUserData().businessUnit;  uncomment when log in done

        // let userObj = dataService.getUserFromServer();
        // dataService.setUser(userObj);
        // console.log("User obj" + userObj);
        $( document ).on( 'UPDATE_HEADER_AND_FOOTER_LANGUAGE', () => {
            console.log( "UPDATE_HEADER_AND_FOOTER_LANGUAGE" );
            self.setInitialData();
            self.setHeaderFooterInfo();
        } );
        $( document ).delegate( '#txtworkOrder', 'keydown', ( e ) => {
            var keyCode = e.keyCode || e.which;
            if ( keyCode == 9 || keyCode == 13 ) {
                e.preventDefault();
                // alert("tabed");
                this.getWorkOrderList();
            }
        } );
        $( document ).on( 'FORCE_PASSWORD_CHANGE', () => {
            this.frcPasswordChange = true;
            this.cleanData();
        } );
        $( document ).on( 'DISABLE_TABS', () => {
            this.hasSelectedSerials = true;
            this.hasSerials = false;
            $( '#woStatus,#tc,#nonconformance,#ipInspection' ).removeClass( 'disabled' );
        } );
        $( document ).on( 'SELECTSERIAL', () => {
            // $('#selectSerials').modal('show');
            this.currentPage = 0;
            this.enableAutoSelected = true;
            this.allSelected = false;
            this.hasOnlyOneSerials = false;
            this.openSelectSerials();
        } );
        $( document ).on( 'WARN_USER', () => {
            // this.hasSerials = true;
            $( '#warnEmptySerials' ).modal( 'show' );
        } );

        //Available to Admin only
        this.enableLanguage = () =>{
            this.allLanguages = [];
            this.selectedLanguages = [];
            this.dataService.getLanguageListFromServer().then( result =>{
                for ( var i = 0;i < result.data.langList.length;i++ ) {
                    let language = {
                        "language":   result.data.langList[i].language,
                        "langLocale": result.data.langList[i].langLocale
                    };
                    this.allLanguages.push( language );
                    if ( result.data.langList[i].isEnabled ) {
                        this.selectedLanguages.push( this.allLanguages[i] );
                    }
                }
                angular.element( "#enableLanguage" ).modal( "show" );
            } );
        };

        //Available to Admin only
        this.saveEnabledLanguages = () => {
            let requestDTO = {
                "loginId":  this.userData.loginId,
                "language": JSON.stringify( this.selectedLanguages )
            };
            console.log( requestDTO );
            if ( this.selectedLanguages.length > 0 ) {
                this.dataService.enableLanguages( requestDTO ).then( result => {
                    console.log( result.data );
                    angular.element( "#enableLanguage" ).modal( "hide" );
                } );
            }
        };

        //Available to all users
        this.changeLANG = () =>{
            this.languageArray = [];
            this.languageCodeArray = [];
            this.selectedLang = "";
            this.dataService.getEnabledLanguages( this.userData.loginId ).then( result =>{
                console.log( result.data );
                this.languageListResponseDTO = result.data.langList;
                for ( var i = 0;i < result.data.langList.length;i++ ) {
                    this.languageArray.push( result.data.langList[i].language );
                    this.languageCodeArray.push( result.data.langList[i].langLocale );
                    if ( result.data.langList[i].isEnabled == true ) {
                        this.selectedLang = result.data.langList[i].language;
                    }
                }
                this.languages = this.languageArray;
                console.log( this.selectedLang );
                angular.element( "#selectLang" ).modal( "show" );
            } );
        };

        //Available to all users
        this.submitLANG = () => {
            if ( !( typeof ( this.selectedLang ) == undefined ) ) {
                let languageLocaleCodeIndex = this.languageArray.indexOf( this.selectedLang );
                this.languageLocaleCode = this.languageListResponseDTO[languageLocaleCodeIndex].langLocale;
                this.ext = this.languageLocaleCode;
                let languageObj = {
                    "language": this.languageLocaleCode
                };
                console.log( "languageObj", languageObj );
                this.dataService.getLanguage( languageObj ).then( result => {
                    console.log( result.data[0].LANGUAGE_SELECTED );
                    if ( result.data[0].LANGUAGE_SELECTED == "English" ) {
                        this.languageLocaleCode = "en_US";
                    }
                    this.dataService.setLanguage( result.data );
                    this.dataService.updateLanguagePreferanceToDB( this.languageLocaleCode );
                    this.setInitialData();
                    angular.element( "#selectLang" ).modal( "hide" );
                    super.updateLang();
                } );
            }
        };

        this.cancelEnabledLanguages = () =>{
            angular.element( "#enableLanguage" ).modal( "hide" );
        };

        this.cancelLANG = () =>{
            angular.element( "#selectLang" ).modal( "hide" );
        };

        this.newBUSubmit = () =>{
            let buObj = { "businessUnit": this.newBU };
            this.dataService.getUserFromServerWhenChangeBusinessUnit( buObj ).then( result => {
                console.log( "NEW User Data", result.data );
                if ( result.data.message ) {
                    angular.element( "#selectBU" ).modal( "hide" );
                    angular.element( "#buChangeFailed" ).modal( "hide" );
                } else {
                    this.dataService.getUser().setUserData( result.data );
                    console.log( "NEW Dataservice user Data", this.dataService.getUser().getUserData() );
                    this.userData = this.dataService.getUser().getUserData();
                    this.setHeaderFooterInfo();
                    super.updateUserData( this.newBU );
                    angular.element( "#selectBU" ).modal( "hide" );
                    document.getElementById( "defaultBUBtn" ).disabled = true;
                    document.getElementById( "submitBU" ).disabled = true;
                    this.$state.go( "app.wolist" );
                }
            } );
            $( '#txtWorkOrderHeader,#txtPartNumberHeader,#txtOrderQtyHeader,#txtOperationHeader,#txtStepHeader,#txtSubStepHeader,#txtworkOrder' ).val( "" );
            $( '#woList' ).addClass( 'active' );
            $( '#woStatus,#tc,#nonconformance,#ipInspection' ).removeClass( 'active' );
        };

        this.changeBU = () =>{
            var gridConfig = new GridController().getGridDefaultConfig();
            var customGridConfig = {
                "dataSource": {
                    "store": {
                        "type": "array",
                        "key":  "businessUnit",
                        "data": []
                    }
                },
                "columnAutoWidth": false,
                "height":          200,
                "headerFilter":    { "visible": false },
                "wordWrapEnabled": false,
                "onRowClick":      ( info ) => {
                    self.updateBU( info.data.businessUnit );
                    document.getElementById( "defaultBUBtn" ).disabled = false;
                    document.getElementById( "submitBU" ).disabled = false;
                    console.log( "CliCKED" );
                },
                "columns": [ {
                    "dataField": "businessUnit",
                    "caption":   "Business Unit"
                },
                {
                    "dataField": "parentBu",
                    "caption":   "Parent Business Unit"
                },
                {
                    "dataField": "businessUnitDesc",
                    "caption":   "Business Unit Description"
                },
                {
                    "dataField": "buIsMasterBu",
                    "caption":   "Master Business Unit?"
                },
                {
                    "dataField": "defaultBU",
                    "caption":   "Default BU ?"
                }
                ],
                "masterDetail": {
                    "enabled":  true,
                    "template": function ( container, options ) {
                        var ChildData = options.data;

                        container.addClass( "internal-grid-container" );

                        $( "<div>" )
                            .addClass( "internal-grid" )
                            .dxDataGrid( {
                                "allowColumnReordering": true,
                                //allowColumnResizing: true,
                                "headerFilter":          {
                                    "visible": false
                                },
                                "rowAlternationEnabled": true,
                                "selection":             {
                                    "mode": 'single'
                                },
                                "wordWrapEnabled": false,
                                "columnAutoWidth": true,
                                "onRowClick":      ( info ) => {
                                    self.updateBU( info.data.childBU );
                                    document.getElementById( "defaultBUBtn" ).disabled = false;
                                    document.getElementById( "submitBU" ).disabled = false;
                                    console.log( " CHILD CliCKED" );
                                    // this.isSelectedBU = true;
                                    $( '#submitBU,#defaultBUBtn' ).removeClass( "disabled" );
                                    info.jQueryEvent.stopPropagation();
                                },
                                "columns": [ {
                                    "dataField": "childBU",
                                    "caption":   "Business Unit"
                                },
                                {
                                    "dataField": "parentBu",
                                    "caption":   "Parent Business Unit"
                                },
                                {
                                    "dataField": "businessUnitDesc",
                                    "caption":   "Business Unit Description"
                                },
                                {
                                    "dataField": "buIsMasterBu",
                                    "caption":   "Master Business Unit?"
                                },
                                {
                                    "dataField": "defaultBU",
                                    "caption":   "Default BU?"
                                }
                                ],
                                "dataSource": ChildData.childBU
                            } ).appendTo( container );
                    }
                }
            };
            this.myConfig = angular.merge( {}, gridConfig, customGridConfig );
            $( "#gridContainerBU" ).dxDataGrid( this.myConfig );

            this.dataService.getBUList( { "loginId": this.dataService.getUser().getUserData().loginId } ).then( result =>{
                let resultData = [];
                console.log( "Mbu Cbu List ", result );
                if ( result.data.masterBUList && result.data.masterBUList.length > 1 ) {
                    let userObject = self.dataService.getUser().getUserData();
                    let defaultBU = userObject.defaultBU;

                    resultData = result.data.masterBUList;

                    // for(var i=0;i<temp.length;i++){
                    //     if(temp[i].businessUnit == temp[i].parentBu || temp[i].parentBu == null || temp[i].parentBu == ""){
                    //         resultData.push(temp[i]);
                    //     }
                    // }

                    for ( var i = 0;i < resultData.length;i++ ) {
                        if ( resultData[i].businessUnit == defaultBU/* DEFAULT BU*/ ) {
                            // console.log(resultData[i].businessUnit);
                            resultData[i].defaultBU = "Yes";
                            break;
                        } else {
                            for ( var j = 0;resultData[i].childBU && j < resultData[i].childBU.length;j++ ) {
                                if ( resultData[i].childBU[j].childBU == defaultBU ) {
                                    resultData[i].childBU[j].defaultBU = "Yes";
                                }
                            }
                        }
                    }
                } else {
                    resultData = [];
                }
                // console.log("GOT BULIST",resultData);
                $( "#gridContainerBU" ).dxDataGrid( {
                    "dataSource": {
                        "store": {
                            "data": resultData
                        }
                    }
                } );
                angular.element( "#selectBU" ).modal( 'show' );
            } );
        };

        this.userPreference = ()=>{
            let params = {
                "loginId": this.userData.loginId,
            };
            $log.info( "Get User Preference obj:", params );
            this.dataService.getUserPref( params ).then( result =>{
                if ( result.data.message ) {
                    this.warningMessage = result.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else if ( result.data.ldata ) {
                    let userPrefdata = JSON.parse( result.data.ldata );
                    this.ShowDashboard = userPrefdata.ShowDashboard;
                    this.ClockOffCompletingSFEOP = userPrefdata.ClockOffCompletingSFEOP;
                    this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                    this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
                    this.defaultOperationCode = userPrefdata.defaultOperationCode;
                } else {
                    this.ShowDashboard = true;
                    this.ClockOffCompletingSFEOP = false;
                    this.enableDefaultOperationCodeForNewTC = false;
                    this.promptWhenSNAssignTCCreateIsInited = false;
                    this.defaultOperationCode = '';
                }
            } );
            angular.element( "#userPref" ).modal( 'show' );
        };

        /** Save user preferences configuration into the database */
        this.saveUserPreference = ()=>{
            let userPref = {
                "ShowDashboard":                      this.ShowDashboard,
                "ClockOffCompletingSFEOP":            this.ClockOffCompletingSFEOP,
                "enableDefaultOperationCodeForNewTC": this.enableDefaultOperationCodeForNewTC,
                "promptWhenSNAssignTCCreateIsInited": this.promptWhenSNAssignTCCreateIsInited,
                "defaultOperationCode":               this.defaultOperationCode
            };
            let userPreference = angular.toJson( userPref ); //Angular toJson strips out any $$ properties.

            let params = {
                "loginId": this.userData.loginId,
                "lData":   userPreference
            };
            $log.info( "User Preference save obj:", params );
            this.dataService.saveUserPref( params ).then( result =>{
                if ( result.message ) {
                    this.warningMessage = result.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } );
        };

        this.cancelBUModal = () =>{
            this.newBU = "";
            document.getElementById( "defaultBUBtn" ).disabled = true;
            document.getElementById( "submitBU" ).disabled = true;
        };

        this.setDefaultBU = () =>{
            let loginId = this.dataService.getUser().getUserData().loginId;
            let defaultBU = this.newBU;
            console.log( "SET DEFAULTdata", defaultBU );
            let obj = {
                "loginId":   loginId,
                "defaultBU": defaultBU
            };
            this.dataService.setDefaultBusinessUnit( obj ).then( result =>{
                console.log( "SET DEFAULT", result.data );
                if ( result.data.message == "Success" ) {
                    self.dataService.getUser().getUserData().defaultBU = defaultBU;
                    console.log( self.dataService.getUser().getUserData() );
                    angular.element( "#selectBU" ).modal( "hide" );
                    document.getElementById( "defaultBUBtn" ).disabled = true;
                    document.getElementById( "submitBU" ).disabled = true;
                    angular.element( '#successDefaultBU' ).modal( 'show' );
                }
            } );
        };

        this.getWorkOrderList = () =>{
            let woNumber = {
                "workOrder":        this.workOrderData ? this.workOrderData.toUpperCase() : this.workOrderData,
                "partNumber":       "",
                "workCenter":       "",
                "currentOperation": "",
                "lastOperation":    "",
                "dateReleased":     "",
                "factoryCode":      "",
                "warehouse":        "",
                "warehouser":       "",
                "serialNumber":     "",
                "workOrderStatus":  "",
                "projectAccess":    this.dataService.getUser().getUserData().projectAccess,
                "activateProjAccs": this.dataService.getUser().getUserData().businessUnitObj.activateProjAccs,
                "sigNumOfPrjCh":    this.dataService.getUser().getUserData().businessUnitObj.sigNumOfPrjCh,
                "inclNullProjects": this.dataService.getUser().getUserData().businessUnitObj.inclNullProjects,
                "loginId":          this.dataService.getUser().getUserData().loginId
            };
            console.log( woNumber );
            this.dataService.woListGet( woNumber ).then( data => {
                if ( data.data.messageType == "INFO" && data.data.message == "So many records" ) {
                    angular.element( '#warnWorkOrderRecords' ).modal( 'show' );
                } else {
                    if ( data.data.workListResults.length <= 0 ) {
                        $( "#txtworkOrder" ).css( "border-color", "red" );
                    } else {
                        self.dataService.setMRU( 'workorder', woNumber.workOrder );
                        $( "#txtworkOrder" ).css( "border-color", "rgb(102,175,233)" );
                        this.MRUData = self.dataService.getMRU().workorder;

                        REST.get( this ).setMRUToDb().then( mruData1 => {
                            let asd = mruData1.data;
                        } );
                    }
                    $( '#woStatus,#tc,#nonconformance,#ipInspection' ).addClass( 'disabled' );
                    this.hasSelectedSerials = false;
                    this.$state.go( "app.wolist" );
                    // this.$state.go('app.wolist',{}, { reload: 'app.wolist' });
                    // super.changes(data.data.workListResults);
                    this.hasSerials = false;
                    $element.trigger( 'LOAD_WOLIST', [ data.data.workListResults ] );
                    console.log( "DATA FROM APP...............", data.data.workListResults );
                }
            } );
        };

        this.successOK = () =>{
            angular.element( '#successUpdate' ).modal( 'hide' );
            angular.element( '#changePassword' ).modal( 'hide' );
        };

        this.successOKDefaultBU = () =>{
            angular.element( "#selectBU" ).modal( "hide" );
            angular.element( '#successDefaultBU' ).modal( 'hide' );
        };

        this.warningYes = () =>{
            this.hasSelectedSerials = true;
            $( '#woStatus,#tc,#nonconformance,#ipInspection' ).removeClass( 'disabled' );
            angular.element( '#warnEmptySerials' ).modal( 'hide' );
            dataService.getUser().getUserData().serials = [];
            this.$state.go( 'app.wostatus' );
        };

        this.warningNo = () =>{
            angular.element( '#warnEmptySerials' ).modal( 'hide' );
        };

        this.cleanData = () =>{
            angular.element( '#successUpdate' ).modal( 'hide' );
            angular.element( '#changePassword' ).modal( 'hide' );
            this.loginId = this.userData.loginId;
            angular.element( '#changePassword' ).modal( 'show' );
        };

        this.cancelPSW = () => {
            this.loginId = "";
            this.password = "";
            this.newpassword = "";
            this.confirmpassword = "";
            this.error = "";
            angular.element( '#changePassword' ).modal( 'hide' );
        };

        this.changePSW = () => {
            console.log( "changePSW" );
            let userInfo = {
                "loginId":         this.userData.loginId, //this.loginId,
                "password":        this.password,
                "newpassword":     this.newpassword,
                "confirmpassword": this.confirmpassword
            };
            console.log( userInfo );

            this.dataService.changePassword( userInfo ).then( result =>{
                let message = result.data.message;
                console.log( message );
                if ( message == "SUCCESS" ) {
                    self.frcPasswordChange = false;
                    angular.element( '#changePassword' ).modal( 'hide' );
                    angular.element( '#successUpdate' ).modal( 'show' );
                    self.loginId = "";
                    self.password = "";
                    self.newpassword = "";
                    self.confirmpassword = "";
                } else {
                    let messageMap = self.vari[0];
                    if ( message ) {
                        self.error = messageMap[message];
                    }
                    angular.element( '#changePassword' ).modal( 'hide' );
                    angular.element( '#pwChangeFailed' ).modal( 'show' );
                }
            } );
        };

        this.openSelectSerials = () =>{
            // this.openSelectSerialNumbers();
            console.log( "select serials cliked" );

            this.selectedSerialNumbers = dataService.getUser().getUserData().workOrderSerials;

            if ( typeof dataService.getUser().getUserData().selectedSerialNums == "undefined" ) {
                this.serialNumberList = lodash.map( this.selectedSerialNumbers, function ( serialNumber ) {
                    return { "SerialNumber": serialNumber, "Selected": false };
                } );
            } else {
                this.serialNumberList = dataService.getUser().getUserData().selectedSerialNums;
            }
            if ( this.isAllSelectedButton == false && this.enableAutoSelected == true ) {
                this.allSelected = false;
                this.onclickAllSerialNumbersSN();
                this.isAllSelectedButton = true;
            }
            this.numberOfPagesSN = Math.ceil( this.serialNumberList.length / this.pageSize );
            this.tempSelectedSerialNums = JSON.parse( JSON.stringify( this.serialNumberList ) );
            if ( this.selectedSerialNumbers.length > 0 ) {
                this.hasSerials = true;
            } else {
                this.hasSerials = false;
                this.hasSelectedSerials = false;
            }
            this.vari = REST.get( this ).returnLanguage();
            console.log( "serialNumbers :" + this.selectedSerialNumbers );
            angular.element( '#successUpdatePWD' ).modal( 'hide' );
            angular.element( '#changePassword' ).modal( 'hide' );

            if ( this.hasOnlyOneSerials == false && this.selectedSerialNumbers && angular.isArray( this.selectedSerialNumbers ) && this.selectedSerialNumbers.length == 1 ) {
                // this.onclickAllSerialNumbersSN();
                // angular.element('#selectSerials').modal('hide');
                this.clickSubmitSN();
                this.hasOnlyOneSerials = true;
            } else {
                angular.element( '#selectSerials' ).modal( 'show' );
            }
        };
        this.onclickAllSerialNumbersSN = () =>{
            $log.info( 'Select All Numbers Onclick' );
            var toggle = !this.allSelected;
            this.allSelected = toggle;
            this.allowSubmit = toggle;
            this.serialNumberList.forEach( function ( element ) {
                element.Selected = toggle;
            }, this );
        };
        this.clickCancelSN = () =>{
            dataService.getUser().getUserData().selectedSerialNums = this.tempSelectedSerialNums;
            this.tempSelectedSerialNums = [];
            $log.info( 'selectSerials Cancel Onclick' );
            angular.element( '#selectSerials' ).modal( 'hide' );
            if ( this.isAllSelectedButton == true && this.enableAutoSelected == true ) {
                this.isAllSelectedButton = false;
            }
        };
        this.clickSubmitSN = () =>{
            $log.info( 'selectSerials Submit Onclick' );
            if ( this.allowSubmit ) { //mob 4/1/16 #32255: Create NC only if SN selected
                if ( this.isAllSelectedButton == true && this.enableAutoSelected == true ) {
                    this.isAllSelectedButton = false;
                }
                this.enableAutoSelected = false;
                let selectedSerials = [];
                const selectedSerialNumbers = lodash.filter( this.serialNumberList, function ( serialNumber ) {
                    return serialNumber.Selected;
                } );
                for ( var x in selectedSerialNumbers ) {
                    selectedSerials.push( selectedSerialNumbers[x].SerialNumber );
                }
                console.log( "selectedserial :" + JSON.stringify( this.serialNumberList ) );
                console.log( "selectedSerials :" + selectedSerials );
                dataService.getUser().getUserData().serials = selectedSerials;
                dataService.getUser().getUserData().selectedSerialNums = this.serialNumberList;
                this.hasSelectedSerials = true;
                $( '#woStatus,#tc,#nonconformance,#ipInspection' ).removeClass( 'disabled' );
                this.$state.go( 'app.wostatus', {}, { "reload": 'app.wostatus' } );
                angular.element( '#selectSerials' ).modal( 'hide' );
                $( '#woStatus' ).addClass( 'active' );
                $( '#woList' ).removeClass( 'active' );
            }
        };
        this.clickSNSelectedSN = () =>{
            console.log( "clickSNSelectedSN invoked" );
            this.allowSubmit = this.serialNumberList.some( element => element.Selected );
        };
        //this.workOrderData = this.dataService.returnWorkOrder();

        // this.setSFS= (isSFS) => {
        //     console.log("setSFS clicked")
        //     if(isSFS){
        //          this.isSFS = true;
        //     }else{
        //         this.isSFS = true;
        //         this.setURL('app.partreplacement');
        //     }
        // }
        // this.loadSFS = () =>{
        //     this.isSFS = false;
        //     this.setURL('app.wolist');
        // }
        this.logout = () =>{
            $log.info( "app.controller logout" );
            if ( this.userData.menuAccessMap.SFEfrmSfeProcess822 ) {
                // check if we are clocked in
                this.dataService.getSfeClockState().then( data => {
                    $log.info( 'getClockState: ', data );
                    if ( data.data.message ) {
                        self.warningMessage = data.data.message;
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        self.clock = data.data.clock;
                        if ( self.clock ) {
                            if ( self.clock.transactType === 'I' ) {
                                self.warnClock = self.vari[0].CLOCKED_ON_WARNING + " " + self.clock.operationCode;
                                self.warnClock = self.warnClock + ", " + self.clock.stepOrder + ", " + self.clock.stepOrderSub;
                                self.warnClock = self.warnClock + ". " + self.vari[0].WISH_TO_CLOCK_OFF;
                                angular.element( '#warnClock' ).modal( 'show' );
                            } else {
                                self.$scope.$parent.$broadcast( "tip:logout", "logout" );
                                console.log( "app.controller logout invoked" );
                            }
                        } else {
                            self.$scope.$parent.$broadcast( "tip:logout", "logout" );
                            console.log( "app.controller logout invoked" );
                        }
                    }
                } );
            } else {
                this.$scope.$parent.$broadcast( "tip:logout", "logout" );
                console.log( "app.controller logout invoked" );
            }
        };

        this.goHome = () =>{ //Called from session timeout logout modal dialog.
            $log.info( 'Redirect to home.html.' );
            this.cleanup(); //Remove listeners.
            if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
                window.location.replace( "./../sfe/home.html" );
            } else {
                window.location.replace( "home.html" );
            }
        };

        this.openAddChartModal = ( data ) => {
            $rootScope.$broadcast( 'DASHBOARD_MENU_ITEM.OPEN_ADD_CHART_MODAL', data );
        };
        // this.BUImage;
        // dataService.getUser().getUserData().then(result => {
        //     this.a = result.data;
        //     this.BUImage = this.a.businessUnitObj.reportHeaderImage;
        //     alert("app ctrl",this.language);
        //     console.log(this.BUImage);
        // });
        /*
        //bind the service to the incoming message
        this.$scope.$root.$on('$messageIncoming', (event, data) => {
            $log.info('got ', angular.fromJson(data));

            this.userService.messagePostData = data;

            if (!this.userService.isValid()) {
                $log.info('');
                location.url = '#/';
            }else{
                this.activate();
            }
        });
        */
        //Get TipQaVersion
    }

    updateBU ( BU ) {
        this.newBU = BU;
        console.log( "NEW BU", this.newBU );
    }

    activate () {
        $log.info( "Activate" );
    }

    openAboutModal () {
        if ( this.tipQaVersion ) {
            angular.element( "#aboutTipQA" ).modal( "show" );
        } else {
            this.dataService.getVersionInfo().then( data =>{
                this.tipQaVersion = data.data.buildNumber;
                angular.element( "#aboutTipQA" ).modal( "show" );
            } );
        }
    }

    getUserGuide () {
        let form = this.constructDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'sqm/downloadUserGuide ';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";
        document.body.appendChild( form );

        return form;
    }

    clockOffNo () {
        angular.element( '#warnClock' ).modal( 'hide' );
        this.$scope.$parent.$broadcast( "tip:logout", "logout" );
        console.log( "app.controller logout invoked" );
    }

    clockOffYes () {
        angular.element( '#warnClock' ).modal( 'hide' );
        let sfeClock = {
            "clockSn":        0,
            "loginid":        this.userData.loginId,
            "workOrder":      this.clock.workOrder,
            "operationCode":  this.clock.operationCode,
            "transactType":   "O",
            "stepOrder":      this.clock.stepOrder,
            "stepOrderSub":   this.clock.stepOrderSub,
            "workCenter":     this.clock.workCenter,
            "clockInOutTime": null,
            "businessUnit":   this.clock.businessUnit,
            "laborType":      this.clock.laborType,
            "rejectDocument": this.clock.rejectDocument,
            "deptNum":        this.clock.deptNum
        };
        let gWorkOrderStep = {};
        let params = {
            "sfeClock":       sfeClock,
            "gWorkOrderStep": gWorkOrderStep
        };
        this.dataService.saveClockOnClockOffData( params ).then( data => {
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( "#warningMess" ).modal( "show" );
            } else {
                this.$scope.$parent.$broadcast( "tip:logout", "logout" );
                console.log( "app.controller logout invoked" );
            }
        } );
    }

    openOperationFind () {
        let findFormParams = {};
        findFormParams.appliesTo = [ 'APPLIES_TO_NC', 'APPLIES_TO_IP', 'APPLIES_TO_ROUTING', 'APPLIES_TO_SPC' ];
        openOperationFindForm( this, findFormParams );
        angular.element( '#operationQuery' ).modal( 'show' );
    }

    selectOperationFind ( rowData ) {
        angular.element( '#operationQuery' ).modal( 'hide' );
        this.defaultOperationCode = rowData.operationCode;
    }

    userCanViewPage ( menuItem ) {
        // $log.info( "userCanViewPage: ", menuItem );
        return ( !this.objectIsEmpty( this.userData.menuAccessMap[menuItem] ) && this.userData.menuAccessMap[menuItem].menuItem != 'N' );
    }

    showBusinessUnitInfo () {
        this.buHomeScreenComment = "";
        this.buHomeScreenAttachSettings.attachmentGrp = this.userData.businessUnitObj.attachGrpComments;
        let memoTextReqDto = {
            "moduleType":   "AC",
            "rStatus":      "A",
            "mtsn":         this.userData.businessUnitObj.homescreenCommentsMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            this.dataService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data.data && data.data.text !== null && data.data.text !== "" ) {
                        this.buHomeScreenComment = data.data.text;
                    }
                } );
        }
        angular.element( '#businessUnitInfo' ).modal( 'show' );
    }

updateSelectedFavoriteMenu () {
        this.selectedFavoriteMenu=[];        
        this.isSelectFavoriteModalOpen = false; 
        this.setToSelectedFavoriteMenu( this.favorite.acMenu );
        this.setToSelectedFavoriteMenu( this.favorite.amMenu );
        this.setToSelectedFavoriteMenu( this.favorite.caMenu );
        this.setToSelectedFavoriteMenu( this.favorite.chMenu );
        this.setToSelectedFavoriteMenu( this.favorite.dmMenu );
        this.setToSelectedFavoriteMenu( this.favorite.gtMenu );

        this.setToSelectedFavoriteMenu( this.favorite.ipMenu );
        this.setToSelectedFavoriteMenu( this.favorite.ncMenu );
        this.setToSelectedFavoriteMenu( this.favorite.smMenu );
        this.setToSelectedFavoriteMenu( this.favorite.snMenu );
        this.setToSelectedFavoriteMenu( this.favorite.spcMenu );
        this.setToSelectedFavoriteMenu( this.favorite.tmMenu );

        console.log( this.selectedFavoriteMenu );

        // save on server
        let loginId = this.dataService.getUser().getUserData().loginId;
        let ldata= angular.toJson( this.favorite );
        let params = {
                    "loginId": loginId,
                    "lData": ldata
                };
        this.dataService.saveUserFavorites(params).then( result =>{
            console.log("result",result);
        });
    }

    cancelSelectedFavoriteMenu(){
        this.isSelectFavoriteModalOpen = false; 
    }

    setToSelectedFavoriteMenu ( module ) {
        let index = this.selectedFavoriteMenu.length;
        for ( let i = 0;i < module.length;i++ ) {
            if ( module[i].markedFavorite == true ) {
                this.selectedFavoriteMenu[index] = module[i];
                index = index + 1;
            }
        }
    }

    getTreeListGridConfig () {
        let gridConfig = new TreeListController().getGridDefaultConfig();
        gridConfig.columns = this.getFavoriteGridColumns( this.vari[0] );
        gridConfig.height = 400;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.treelistcanedit',
        };
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.headerFilter = { "visible": false };

        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.keyExpr = "keyId";
        gridConfig.parentIdExpr = "parentID";
        gridConfig.showRowLines = true;

        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };

        return gridConfig;
    }

    getFavoriteGridColumns ( lang ) {
        let columns = [
            {
                "dataField":    "menuHeading",
                "caption":      "MenuItem",
                "alignment":    "center",
                "allowEditing": false
            },
            {
                "dataField":          "markedFavorite",
                "caption":            "Favorite",
                "alignment":          "center",
                "allowEditing":       true,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.markedFavorite == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? true : false );
                    this.defaultSetCellValue( rowData, newValue );
                },
            }
        ];
        return columns;
    }
    manageFavorites () { 
        this.isSelectFavoriteModalOpen = true;       
        angular.element( '#selectFavoriteModal' ).modal( 'show' );
    }

    getUserFavorites(){
        // call api to get favorites menu
        // if favorites is not nul use serve favorites else set default favorites

        let loginId = this.dataService.getUser().getUserData().loginId;
        let params = {
                "loginId": loginId
            };

        this.dataService.getUserFavorites(params).then( result =>{
            console.log("getUserFavorites",result);
            if(result.data.ldata){
                let ldata = angular.fromJson(result.data.ldata);
                this.selectedFavoriteMenu = [];
                this.getDefaultFavoriteMenu();
                this.setSelectedFavoriteMenu(ldata.acMenu, this.favorite.acMenu);
                this.setSelectedFavoriteMenu(ldata.amMenu, this.favorite.amMenu);
                this.setSelectedFavoriteMenu(ldata.caMenu, this.favorite.caMenu);
                this.setSelectedFavoriteMenu(ldata.chMenu, this.favorite.chMenu);
                this.setSelectedFavoriteMenu(ldata.dmMenu, this.favorite.dmMenu);
                this.setSelectedFavoriteMenu(ldata.gtMenu, this.favorite.gtMenu);

                this.setSelectedFavoriteMenu(ldata.ipMenu, this.favorite.ipMenu);
                this.setSelectedFavoriteMenu(ldata.ncMenu, this.favorite.ncMenu);
                this.setSelectedFavoriteMenu(ldata.smMenu, this.favorite.smMenu);
                this.setSelectedFavoriteMenu(ldata.snMenu, this.favorite.snMenu);
                this.setSelectedFavoriteMenu(ldata.spcMenu, this.favorite.spcMenu);
                this.setSelectedFavoriteMenu(ldata.tmMenu, this.favorite.tmMenu);                
            }else{
                this.getDefaultFavoriteMenu();
            }
        });
    }

    setSelectedFavoriteMenu( selectedMenu, defaultMenu ){
        /*console.log('selectedMenu',selectedMenu);
        console.log('defaultMenu',defaultMenu);*/
        if(selectedMenu){
            for (var i = 0; i<defaultMenu.length; i++) {
                for (var j = 0; j<selectedMenu.length; j++) {                
                    if((defaultMenu[i].keyId == selectedMenu[j].keyId)&&(selectedMenu[j].markedFavorite == true)){
                        defaultMenu[i].markedFavorite = true;
                        this.selectedFavoriteMenu[this.selectedFavoriteMenu.length] = defaultMenu[i];
                    }
                }
            }
        }
    }

    getDefaultFavoriteMenu(){
        this.favorite.acMenu = this.getACMenu();
        this.favorite.amMenu = this.getAMMenu();
        this.favorite.caMenu = this.getCAMenu();
        this.favorite.chMenu = this.getCHMenu();
        this.favorite.dmMenu = this.getDMMenu();
        this.favorite.gtMenu = this.getGTMenu();
        this.favorite.ipMenu = this.getIPMenu();
        this.favorite.ncMenu = this.getNCMenu();
        this.favorite.smMenu = this.getSMMenu();
        this.favorite.snMenu = this.getSNMenu();
        this.favorite.spcMenu = this.getSPCMenu();
        this.favorite.tmMenu = this.getTMMenu();
    }
    
    getTMMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          3,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }

    getSPCMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          3,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }

    getSNMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Serial Number Assignment",
            "markedFavorite": false,
            "url":            "app.shopfloorexecution.sfeserialassign",
            "parentID":       1
        }, {
            "keyId":          3,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          5,
            "menuHeading":    "Code Maintenance",
            "markedFavorite": false,
            "parentID":       4
        },{
            "keyId":          5,
            "menuHeading":    "Specific Instructions",
            "markedFavorite": false,
            "url":            "app.codemaintenance.specificinstruction.specificinstructionquery",
            "parentID":       5
        }, {
            "keyId":          6,
            "menuHeading":    "General",
            "markedFavorite": false,
            "parentID":       4
        }, {
            "keyId":          7,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          8,
            "menuHeading":    "Supplier Category",
            "markedFavorite": false,
            "url":            "app.suppliercategory",
            "parentID":       7
        }, {
            "keyId":          9,
            "menuHeading":    "Supplier Letter Type",
            "markedFavorite": false,
            "url":            "app.suppliermanagement.suppliercommadmin.letterlist",
            "parentID":       7
        } ];
    }

    getSMMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Bid Calculator",
            "markedFavorite": false,
            "url":            "app.suppliermanagement.bidcalculator",
            "parentID":       1
        },{
            "keyId":          3,
            "menuHeading":    "Letter Distribution",
            "markedFavorite": false,
            "url":            "app.suppliermanagement.letterdistribution",
            "parentID":       1
        },{
            "keyId":          4,
            "menuHeading":    "Process Monthly Results",
            "markedFavorite": false,
            "url":            "app.processmonthlyresults.receivingdelivery",
            "parentID":       1
        },{
            "keyId":          5,
            "menuHeading":    "Supplier Master",
            "markedFavorite": false,
            "url":            "app.suppliermaster.supplierquery",
            "parentID":       1
        },{
            "keyId":          6,
            "menuHeading":    "Supplier Recovery",
            "markedFavorite": false,
            "url":            "app.suppliermanagement.supplierrecovery",
            "parentID":       1
        },{
            "keyId":          7,
            "menuHeading":    "View Monthly Results",
            "markedFavorite": false,
            "url":            "app.suppliermanagement.viewmonthlyresults.suppliergridview",
            "parentID":       1
        },{
            "keyId":          8,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       1
        }, {
            "keyId":          9,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          10,
            "menuHeading":    "Code Maintenance",
            "markedFavorite": false,
            "parentID":       9
        },{
            "keyId":          11,
            "menuHeading":    "Capability Code",
            "markedFavorite": false,
            "url":            "app.codemaintenance.capabilitycode",
            "parentID":       10
        }, {
            "keyId":          12,
            "menuHeading":    "Qualitative Indicator",
            "markedFavorite": false,
            "url":            "app.codemaintenance.qualitativeindicator",
            "parentID":       10
        },{
            "keyId":          13,
            "menuHeading":    "Supplier Type",
            "markedFavorite": false,
            "url":            "app.codemaintenance.suppliertype",
            "parentID":       10
        },{
            "keyId":          14,
            "menuHeading":    "Supplier Status",
            "markedFavorite": false,
            "url":            "app.codemaintenance.supplierstatus",
            "parentID":       10
        },{
            "keyId":          15,
            "menuHeading":    "Survey Approval Class",
            "markedFavorite": false,
            "url":            "app.codemaintenance.surveyapproval",
            "parentID":       10
        },{
            "keyId":          16,
            "menuHeading":    "General",
            "markedFavorite": false,
            "parentID":       9
        },{
            "keyId":          17,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          18,
            "menuHeading":    "Supplier Category",
            "markedFavorite": false,
            "url":            "app.suppliercategory",
            "parentID":       17
        }, {
            "keyId":          19,
            "menuHeading":    "Supplier Letter Type",
            "markedFavorite": false,
            "url":            "app.suppliermanagement.suppliercommadmin.letterlist",
            "parentID":       17
        } ];
    }

    getNCMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Nonconformance",
            "markedFavorite": false,
            "url":            "app.nonconformance.nclist",
            "parentID":       1
        }, {
            "keyId":          3,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          5,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }

    getIPMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          3,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Code Maintenance",
            "markedFavorite": false,
            "parentID":       3
        }, {
            "keyId":          5,
            "menuHeading":    "General",
            "markedFavorite": false,
            "parentID":       3
        }, {
            "keyId":          6,
            "menuHeading":    "Commodity to Common Relation",
            "markedFavorite": false,
            "url":            "app.ipcommoditytocommonrelation.commoditytocommonquery",
            "parentID":       5
        }, {
            "keyId":          7,
            "menuHeading":    "Common Criteria",
            "markedFavorite": false,
            "url":            "app.ipcommoncriteria.ipcommoncriteriaquery",
            "parentID":       5
        }, {
            "keyId":          8,
            "menuHeading":    "First Article Inspection",
            "markedFavorite": false,
            "url":            "app.fai.faiquery",
            "parentID":       5
        }, {
            "keyId":          9,
            "menuHeading":    "IP Operation to Common Relation",
            "markedFavorite": false,
            "url":            "app.operationtocommonrelation.operationtocommonquery",
            "parentID":       5
        }, {
            "keyId":          10,
            "menuHeading":    "Part Group to Common Relation",
            "markedFavorite": false,
            "url":            "app.partgrouptocommonrelation.partgrouptocommonquery",
            "parentID":       5
        }, {
            "keyId":          11,
            "menuHeading":    "Process to Common Relation",
            "markedFavorite": false,
            "url":            "app.auditadministration.amprocessquery",
            "parentID":       5
        }, {
            "keyId":          12,
            "menuHeading":    "Specific Criteria",
            "markedFavorite": false,
            "url":            "app.specificcriteria.specificcriteriaquery",
            "parentID":       5
        } ];
    }

    getGTMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          3,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }

    getDMMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Document Management",
            "markedFavorite": false,
            "parentID":       1
        }, {
            "keyId":          3,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          5,
            "menuHeading":    "Code Maintenance",
            "markedFavorite": false,
            "parentID":       4
        }, {
            "keyId":          6,
            "menuHeading":    "Task Code",
            "markedFavorite": false,
            "url":            "#",
            "parentID":       5
        }, {
            "keyId":          7,
            "menuHeading":    "General",
            "markedFavorite": false,
            "parentID":       4
        }, {
            "keyId":          8,
            "menuHeading":    "Task Plan Template",
            "markedFavorite": false,
            "url":            "#",
            "parentID":       7
        }, {
            "keyId":          9,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }

    getCHMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          3,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }

    getCAMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Corrective Action",
            "markedFavorite": false,
            "url":            "app.correctiveaction.calist",
            "parentID":       1
        }, {
            "keyId":          3,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          5,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }
    getAMMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Audit Management",
            "markedFavorite": false,
            "url":            "app.auditprocess.auditlist",
            "parentID":       1
        }, {
            "keyId":          3,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          5,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }
    getACMenu () {
        return [ {
            "keyId":          1,
            "menuHeading":    "Process",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          2,
            "menuHeading":    "Reports",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          3,
            "menuHeading":    "Administration",
            "markedFavorite": false,
            "parentID":       0
        }, {
            "keyId":          4,
            "menuHeading":    "Setup",
            "markedFavorite": false,
            "parentID":       0
        } ];
    }

    megaMenu ( menuName ) {

        this.isMegaMenu = true;
        this.isFavorite = false;
        switch ( menuName ) {
            case 'MASTER_DATA': {
                this.megaMenuItem = this.getMasterDataManagement( this.vari[0] );
                $log.info( "getMasterDataManagement: ", this.megaMenuItem );
                break;
            }
            case 'AM': {
                this.megaMenuItem = this.getAuditManagement( this.vari[0], this.userData, this.enums );
                $log.info( "getAuditManagement: ", this.megaMenuItem );
                break;
            }
            case 'CA': {
                this.megaMenuItem = this.getCorrectiveAction( this.vari[0], this.userData, this.enums );
                $log.info( "getCorrectiveAction: ", this.megaMenuItem );
                break;
            }
            case 'NC': {
                this.megaMenuItem = this.getNonconformance( this.vari[0], this.userData, this.enums );
                $log.info( "getNonconformance: ", this.megaMenuItem );
                break;
            }
            case 'SM': {
                this.megaMenuItem = this.getSupplierManagement( this.vari[0], this.userData, this.enums );
                $log.info( "getSupplierManagement: ", this.megaMenuItem );
                break;
            }
            case 'AC': {
                this.megaMenuItem = this.getAccessControl( this.vari[0] );
                break;
            }
            case 'CH': {
                this.megaMenuItem = this.getComplaintHandling( this.vari[0] );
                break;
            }
            case 'GTM': {
                this.megaMenuItem = this.getGageTool( this.vari[0] );
                break;
            }
            case 'TM': {
                this.megaMenuItem = this.getTrainingManagement( this.vari[0] );
                break;
            }
            case 'SPC': {
                this.megaMenuItem = this.getStatisticalProcessControl( this.vari[0] );
                break;
            }
            case 'DM': {
                this.megaMenuItem = this.getDocumentManagement( this.vari[0] );
                break;
            }
            case 'IPI': {
                this.megaMenuItem = this.getIn_ProcessInspection( this.vari[0] );
                break;
            }
            case 'RI': {
                this.megaMenuItem = this.getReceivingInspection( this.vari[0], this.userData, this.enums );
                break;
            }
            case 'CM': {
                this.megaMenuItem = this.getConfigurationManagement( this.vari[0] );
                break;
            }
            case 'SFE': {
                this.megaMenuItem = this.getShopFloorExecution( this.vari[0], this.userData, this.enums );
                break;
            }
            case 'Favorites': {
                this.getUserFavorites();
                $log.info( "selectedFavoriteMenu: ",this.selectedFavoriteMenu ); 
                this.isMegaMenu = false;
                this.isFavorite=true;
                break;
            }
            default:
                this.megaMenuName = {};
        }

                if (this.isFavorite) {
                    angular.element( '#favoritesMenu' ).modal( 'show' );
                    angular.element( '#megaMenu' ).modal( 'hide' );

                    if( this.isSelectFavoriteModalOpen == true){       
                        angular.element( '#selectFavoriteModal' ).modal( 'show' );
                    }
                }else{
                    angular.element( '#megaMenu' ).modal( 'show' );
                    angular.element( '#favoritesMenu' ).modal( 'hide' );
                    angular.element( '#selectFavoriteModal' ).modal( 'hide' );
                }
    }

    getShopFloorExecution ( lang, userData, enums ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Shop Floor Execution",
                "menuItem": [
                    {
                        "menuName": "Process",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userCanViewPage( 'SFEfrmGSerialAssignments822' ) );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( this.userCanViewPage( 'SFEfrmGSerialAssignments822' ) );
                                        },
                                        "name": lang.SERIALNUM_ASSIGNMENT,
                                        "url":  "serialassign"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userCanViewPage( 'SFEfrmSfeProcess822' ) );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( this.userData.moduleId == this.enums.MODULE_NAME.SFE );
                                        },
                                        "name": lang.SHOP_FLOOR,
                                        "url":  "app.shopfloorexecution.sfelist"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userCanViewPage( 'SFEfrmSfeWorkInstructions822' ) );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( ( this.vari[0].ENVIRONMENT != 'PROD' ) && this.userCanViewPage( 'SFEfrmGSerialAssignments822' ) );
                                        },
                                        "name": lang.WORK_INSTRUCTION,
                                        "url":  "app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionquery"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION,
                        "ul":       [
                            {
                                "name": lang.CODE_MAINTENANCE,
                                "li":   [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SNfrmSnSpecInstruct218 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( !this.userData.menuAccessMap.SNfrmSnSpecInstruct218 || !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == 'N' );
                                        },
                                        "name": lang.SPECIFIC_INSTRUCTIONS,
                                        "url":  "app.codemaintenance.specificinstruction.specificinstructionquery"
                                    }
                                ]
                            },
                            {
                                "name": "General",
                                "li":   [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.AMfrmAmCommodityToCriteria389 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        "Commodity to Common Relation",
                                        "url":         "app.auditadministration.amcommodityquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userCanViewPage( 'IPfrmIpCommCrit121' ) || this.vari[0].ENVIRONMENT === 'PROD' );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.COMMON_CRITERIA,
                                        "url":         "app.ipcommoncriteria.ipcommoncriteriaquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.IPfrmIpFirstReceipt121 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( this.vari[0].ENVIRONMENT != 'PROD' );
                                        },
                                        "name": lang.FAI_INSPECT,
                                        "url":  "app.fai.faiquery"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": function () {
                                            return ( ( this.vari[0].ENVIRONMENT != 'PROD' ) && ( this.userData.menuAccessMap.IPfrmIpPgrpToCrit121 && this.userData.menuAccessMap.IPfrmIpOperationToCrit121.accessType != 'N' ) );
                                        },
                                        "name": lang.OPERATION_COMMON_RELATION,
                                        "url":  "app.operationtocommonrelation.operationtocommonquery"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": function () {
                                            return ( ( this.vari[0].ENVIRONMENT != 'PROD' ) && ( this.userData.menuAccessMap.IPfrmIpPgrpToCrit121 && this.userData.menuAccessMap.IPfrmIpPgrpToCrit121.accessType != 'N' ) );
                                        },
                                        "name": lang.PART_GROUP_TO_COMMON_RELATION,
                                        "url":  "app.partgrouptocommonrelation.partgrouptocommonquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.AMfrmAmProcToCrit389 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        "Process to Common Relation",
                                        "url":         "app.auditadministration.amprocessquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.IPfrmIpCriteria121 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.SPECIFIC_CRITERIA,
                                        "url":         "app.specificcriteria.specificcriteriaquery"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": lang.SET_UP,
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SFEfrmGOperation828 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.OPERATION_CODE,
                                        "url":         "app.operationcode.operationcodequery"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        "Routing",
                                        "url":         "#"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        "Work Order",
                                        "url":         "#"
                                    }

                                ]
                            }
                        ]
                    }
                ]
            }
        };
        return megaMenu;
    }

    getConfigurationManagement ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Configuration Management",
                "menuItem": [
                    {
                        "menuName": "Process",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = !this.userCanViewPage( 'SFEfrmGSerialAssignments822' );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.SERIALNUM_ASSIGNMENT,
                                        "url":         "serialassign"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION,
                        "ul":       [
                            {
                                "name": lang.CODE_MAINTENANCE,
                                "li":   [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SNfrmSnSpecInstruct218 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( !this.userData.menuAccessMap.SNfrmSnSpecInstruct218 || ( this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == 'N' ) );
                                        },
                                        "name": lang.SPECIFIC_INSTRUCTIONS,
                                        "url":  "app.codemaintenance.specificinstruction.specificinstructionquery"
                                    }
                                ]
                            },
                            {
                                "name": "General"
                            }
                        ]
                    },
                    {
                        "menuName": lang.SET_UP,
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmSrSetup468 );
                                            $log.info( "ngHideValue: ", ngHideValue );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.SUPPLIER_CATEGORY,
                                        "url":         "app.suppliercategory"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        lang.SUPPLIER_LETTER_TYPE,
                                        "url":         "app.suppliermanagement.suppliercommadmin.letterlist"
                                    }

                                ]
                            }
                        ]
                    }
                ]
            }
        };
        return megaMenu;
    }
    getReceivingInspection ( lang, userData, enums ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Receiving Inspection",
                "menuItem": [
                    {
                        "menuName": "Process",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        "Receiving / Source Inspection",
                                        "url":         "app.sourceinspection.sourcelist"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getIn_ProcessInspection ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "In-Process Inspection",
                "menuItem": [
                    {
                        "menuName": "Process"
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION,
                        "ul":       [
                            {
                                "name": lang.CODE_MAINTENANCE
                            },
                            {
                                "name": "General",

                                "li": [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.IPfrmIpCommodityToCriteria121 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        "Commodity to Common Relation",
                                        "url":         "app.ipcommoditytocommonrelation.commoditytocommonquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userCanViewPage( 'IPfrmIpCommCrit121' ) || this.vari[0].ENVIRONMENT === 'PROD' );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.COMMON_CRITERIA,
                                        "url":         "app.ipcommoncriteria.ipcommoncriteriaquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.IPfrmIpFirstReceipt121 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( this.vari[0].ENVIRONMENT != 'PROD' );
                                        },
                                        "name": lang.FAI_INSPECT,
                                        "url":  "app.fai.faiquery"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": function () {
                                            return ( ( this.vari[0].ENVIRONMENT != 'PROD' ) && ( this.userData.menuAccessMap.IPfrmIpPgrpToCrit121 && this.userData.menuAccessMap.IPfrmIpOperationToCrit121.accessType != 'N' ) );
                                        },
                                        "name": lang.OPERATION_COMMON_RELATION,
                                        "url":  "app.operationtocommonrelation.operationtocommonquery"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": function () {
                                            return ( ( this.vari[0].ENVIRONMENT != 'PROD' ) && ( this.userData.menuAccessMap.IPfrmIpPgrpToCrit121 && this.userData.menuAccessMap.IPfrmIpPgrpToCrit121.accessType != 'N' ) );
                                        },
                                        "name": lang.PART_GROUP_TO_COMMON_RELATION,
                                        "url":  "app.partgrouptocommonrelation.partgrouptocommonquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.AMfrmAmProcToCrit389 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        "Process to Common Relation",
                                        "url":         "app.auditadministration.amprocessquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.IPfrmIpCriteria121 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.SPECIFIC_CRITERIA,
                                        "url":         "app.specificcriteria.specificcriteriaquery"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getDocumentManagement ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Document Management",
                "menuItem": [
                    {
                        "menuName": "Process",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        "Document Management",
                                        "url":         "#"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION,
                        "ul":       [
                            {
                                "name": lang.CODE_MAINTENANCE,
                                "li":   [
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        "Task Code",
                                        "url":         "#"
                                    }
                                ]
                            },
                            {
                                "name": "General",
                                "li":   [
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        "Task Plan Template",
                                        "url":         "#"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getStatisticalProcessControl ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Statistical Process Control",
                "menuItem": [
                    {
                        "menuName": "Process"
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getTrainingManagement ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Training Management",
                "menuItem": [
                    {
                        "menuName": "Process"
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getSupplierManagement ( lang, userData, enums ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Supplier Management",
                "menuItem": [
                    {
                        "menuName": "Process",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmSRBidCalc3 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.BID_CALCULATOR,
                                        "url":         "app.suppliermanagement.bidcalculator"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmSRMonthlyLetter35 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( this.userData.moduleId != this.enums.MODULE_NAME.SFE );
                                        },
                                        "name": lang.LETTER_DISTRIBUTION,
                                        "url":  "app.suppliermanagement.letterdistribution"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( ( !this.userData.menuAccessMap.PSfrmCalcRating3 && this.userData.restrictSupplier ) || ( !this.userData.menuAccessMap.SRfrmCalcRating3 ) );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function ( userData_, enums_ ) {
                                            return ( this.userData_.moduleId != this.enums_.MODULE_NAME.SFE );
                                        },
                                        "name": lang.PROCESS_MONTHLY_RESULTS,
                                        "url":  "app.processmonthlyresults.receivingdelivery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmSupplier3 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( this.userData.moduleId != this.enums.MODULE_NAME.SFE );
                                        },
                                        "name": lang.SM,
                                        "url":  "app.suppliermaster.supplierquery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmSrSupplierRecovery3 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( this.userData.moduleId != this.enums.MODULE_NAME.SFE );
                                        },
                                        "name": lang.SM_SUPPLIER_RECOVERY,
                                        "url":  "app.suppliermanagement.supplierrecovery"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmViewMonthly3 );
                                            $log.info( "ngHideValue: ", ngHideValue );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function () {
                                            return ( this.userData.moduleId != this.enums.MODULE_NAME.SFE );
                                        },
                                        "name": lang.VIEW_MONTHLY_RESULTS,
                                        "url":  "app.suppliermanagement.viewmonthlyresults.suppliergridview"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION,
                        "ul":       [
                            {
                                "name": lang.CODE_MAINTENANCE,
                                "li":   [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmSrPCodeStatus467 );
                                            $log.info( "ngHideValue: ", ngHideValue );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.CAPABILITY_CODE,
                                        "url":         "app.codemaintenance.capabilitycode"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        lang.QUALITATIVE_INDICATOR,
                                        "url":         "app.codemaintenance.qualitativeindicator"
                                    },
                                    {
                                        "isHide": function () {
                                            return true;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.SM_SUPPLIER_TYPE,
                                        "url":         "app.codemaintenance.suppliertype"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmSrStatus467 );
                                            $log.info( "ngHideValue: ", ngHideValue );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.SM_SUPPLIER_STATUS,
                                        "url":         "app.codemaintenance.supplierstatus"
                                    },
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmGApprClass467 );
                                            $log.info( "ngHideValue: ", ngHideValue );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.SURVEY_APPROVAL_CLASS,
                                        "url":         "app.codemaintenance.surveyapproval"
                                    }

                                ]
                            },
                            {
                                "name": "General"
                            }
                        ]
                    },
                    {
                        "menuName": lang.SET_UP,
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SRfrmSrSetup468 );
                                            $log.info( "ngHideValue: ", ngHideValue );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.SUPPLIER_CATEGORY,
                                        "url":         "app.suppliercategory"
                                    },
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        lang.SUPPLIER_LETTER_TYPE,
                                        "url":         "app.suppliermanagement.suppliercommadmin.letterlist"
                                    }

                                ]
                            }
                        ]
                    }
                ]
            }
        };

        $log.info( "megaMenu: ", megaMenu );
        return megaMenu;
    }

    getNonconformance ( lang, userData, enums ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Nonconformance",
                "menuItem": [
                    {
                        "menuName": "Process",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function ( userData_ ) {
                                            let ngHideValue = ( ( !userData_.menuAccessMap.PSfrmCaProcess1 && userData_.restrictSupplier ) || ( !userData_.menuAccessMap.CAfrmCaProcess1 && ( userData_.isWebAdmin || !userData_.restrictSupplier ) ) );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function ( userData_, enums_ ) {
                                            return ( userData_.moduleId != enums_.MODULE_NAME.SFE );
                                        },
                                        "name": "Nonconformance",
                                        "url":  "app.nonconformance.nclist"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getCorrectiveAction ( lang, userData, enums ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Corrective Action",
                "menuItem": [
                    {
                        "menuName": "Process",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function ( userData_ ) {
                                            let ngHideValue = ( ( !userData_.menuAccessMap.PSfrmCaProcess1 && userData_.restrictSupplier ) || ( !userData_.menuAccessMap.CAfrmCaProcess1 && ( userData_.isWebAdmin || !userData_.restrictSupplier ) ) );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function ( userData_, enums_ ) {
                                            return ( userData_.moduleId != enums_.MODULE_NAME.SFE );
                                        },
                                        "name": "Corrective Action",
                                        "url":  "app.correctiveaction.calist"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getGageTool ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Gage & Tool",
                "menuItem": [
                    {
                        "menuName": "Process"
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getAccessControl ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Access Control",
                "menuItem": [
                    {
                        "menuName": "Process"
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getComplaintHandling ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Complaint Handling",
                "menuItem": [
                    {
                        "menuName": "Process"
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }
    getAuditManagement ( lang, userData, enums ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Audit Management",
                "menuItem": [
                    {
                        "menuName": "Process",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function ( userData_ ) {
                                            let ngHideValue = ( ( !userData_.menuAccessMap.PSfrmAMAudit384 && userData_.restrictSupplier ) || ( !userData_.menuAccessMap.AMfrmAMAudit384 && ( userData_.isWebAdmin || !userData_.restrictSupplier ) ) );
                                            return ngHideValue;
                                        },
                                        "ifCondation": function ( userData_, enums_ ) {
                                            return ( userData_.moduleId != enums_.MODULE_NAME.SFE );
                                        },
                                        "name": "Audit Management",
                                        "url":  "app.auditprocess.auditlist"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "Reports"
                    },
                    {
                        "menuName": lang.ADMINISTRATION
                    },
                    {
                        "menuName": lang.SET_UP
                    }
                ]
            }
        };
        return megaMenu;
    }

    getMasterDataManagement ( lang ) {
        let megaMenu = {
            "megaMenu": {
                "heading":  "Master Data Management",
                "menuItem": [
                    {
                        "menuName": lang.CODE_MAINTENANCE,
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide": function () {
                                            let ngHideValue = ( !this.userData.menuAccessMap.SFEfrmGOperation828 );
                                            return ngHideValue;
                                        },
                                        "ifCondation": true,
                                        "name":        lang.OPERATION_CODE,
                                        "url":         "app.operationcode.operationcodequery"
                                    }, 
                                    {
                                        "ifCondation": this.userData.isWebAdmin,
                                        "name":        lang.DATA_SEGMENT,
                                        "url":         "app.datasegment.datasegmentquery"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "General"
                    },
                    {
                        "menuName": "Master Data",
                        "ul":       [
                            {
                                "li": [
                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        "Routing",
                                        "url":         "app.masterdata.mdrouting.mdroutingquery"
                                    },

                                    {
                                        "isHide":      false,
                                        "ifCondation": true,
                                        "name":        "Work Order",
                                        "url":         "app.masterdata.mdworkorder.woquery"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "menuName": "TBD"
                    }
                ]
            }
        };
        return megaMenu;
    }
}

export default AppController;

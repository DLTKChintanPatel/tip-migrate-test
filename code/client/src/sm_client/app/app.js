// LINT_TAG 36B69854878C5243B83EF24E8D5931BD72D005875CE78FA3A951015752C327F3
import angular from 'angular';
import 'angular-ui-bootstrap';
import 'ngStorage';
import $log from 'hlog';
import AppComponent from './app.component';
import Common from './common/common';
import Components from './components/components';
import tipSplitter from './components/splitter/splitter';
import assetTypeStockRoomSelect from './components/common/assetTypeStockRoomSelect/assetTypeStockRoomSelect';
import domain from './components/transfer/transfer.domain';
import helpForm from './components/common/modalHelpDoc/helpForm';
import downloadFile from './components/common/downloadFile/downloadFile';
import sfeMultiOpClock from './components/common/sfeMultiOpClock/sfeMultiOpClock';
import sfeClock from './components/common/sfeClock/sfeClock';
import uiRouter from "@uirouter/angularjs";
import { upgradeModule } from "@uirouter/angular-hybrid";
import { downgradeComponent } from '@angular/upgrade/static';
import { environment } from 'src/environments/environment';
import { EncryptDecryptService } from './sharedTools/encryptdecrypt.service';
import { isNullOrUndefined } from './utils/objectUtils';
import grid from './components/grid/grid';
import operationFindForm from './components/common/operationFindForm/operationFindForm';

function ConfigureHttpProvider ( $httpProvider ) {
    $log.info( 'Configuring httpProvider' );
    $httpProvider.defaults.useXDomain = true;
    $httpProvider.defaults.withCredentials = true;
    delete $httpProvider.defaults.headers.common['X-Requested-With'];
    $httpProvider.defaults.headers.common.Accept = 'application/json';
    $httpProvider.defaults.headers.common['Content-Type'] = 'application/json';
    //extra
    // $httpProvider.defaults.headers.common['Cache-Control'] = 'no-cache';
    // $httpProvider.defaults.headers.common['Pragma'] = 'no-cache';
}

var requestInterceptor = function ($q) {
    let ExcludeURLList = [
        "/sm/login",
        "/api/",
        "template/modal/backdrop.html",
        "template/modal/window.html"
    ];

    const encryptDecryptService = new EncryptDecryptService();
    let requestUrl;
    let responseType;
    return {
        "request": function (config) {
            let body = config.data;
            requestUrl = config.url;
            responseType = config.responseType;

            let excludedURL = ExcludeURLList.filter(element => {
                return requestUrl.includes(element);
            });
            excludedURL = ["a"];
            if (!(excludedURL && excludedURL.length > 0)) {
                if (body && body.length > 0) {
                    config.data = encryptDecryptService.encrypt(sessionStorage.getItem("passphrase"), body);
                }
            }
            console.log('request started...');
            return config;
        },
        "requestError": function (rejection) {
            return $q.reject(rejection);
        },
        "response": function (result) {
            let excludedURL = ExcludeURLList.filter(element => {
                return requestUrl.includes(element);
            });
            excludedURL = ["a"];
            console.log("result data...", result.data);
            if (!(excludedURL && excludedURL.length > 0) && ((responseType && responseType != "blob") || (!responseType))) {
                result.data =  result.data != null && result.data != "" && result.data.Response.response != null && result.data.Response.response != "" ? JSON.parse(encryptDecryptService.decrypt(sessionStorage.getItem("passphrase"), result.data.Response.response)) : result.data;
            }
            console.log('response started...');
            return result;
        },
        "responseError": function (response) {
            return $q.reject(response);
        }
    };
};

let appModule = angular.module( 'app', [
    uiRouter, 'ngStorage', 'ui.bootstrap', 'ui.router.state.events', grid.name, operationFindForm.name,
    assetTypeStockRoomSelect.name,
    tipSplitter.name,
    Common.name,
    Components.name,
    helpForm.name,
    downloadFile.name,
    sfeMultiOpClock.name,
    sfeClock.name,
    upgradeModule.name
] ).factory( 'domain', domain.factory )
// .config(function($urlRouterProvider){
//     // when there is an empty route, redirect to /app/dashboard
//     $urlRouterProvider.when('/', '/app/dashboard');
// })
    .config( ( $stateProvider, $localStorageProvider )=>{
        /*
        Because we are using components , ui-router cannot inject the values into constructors
        because the constructors are created outside the routers scope. We have to stash the resolved value
        back into the service because the service will be injectiable via $inject
         */
        $stateProvider
            .state( 'app', {
                "abstract": true,
                "url":      '/app',
                "template": '<ui-view/>',
                "resolve":  {
                    "dataService": 'dataService',
                    "userService": 'userService',
                    "user":        function ( userService, dataService, $localStorage ) {
                        "use strict";

                        let url = new URL(window.location.href);
                        if (url.href.includes("app/unauthorizeddocumentviewer")) {
                            dataService.setUser(null);
                            return null;
                        }
                        console.log( "url: ", url.href );
                        let userLoginReq = {};
                        if (url.search !== "") {
                            let bu = url.searchParams.get("businessUnit");
                            if (bu !== "") {
                                userLoginReq = {
                                    "businessUnit": bu
                                };
                            }
                        }
                        var userObj = dataService.getUserFromServerWhenChangeBusinessUnit(userLoginReq).then( data => {
                            console.log( "User Data: ", data.data );
                            window.localStorage.setItem('loginId', data.data.loginId);
                            $log.info("isSamlUser :", data.data.samlUser);
                            if (data.data.samlUser === true) {
                                window.localStorage.setItem('ssoapproverlogin', true);
                                dataService.loginSuccess(data.data.loginId, data.data.businessUnit);
                            } else {
                                window.localStorage.removeItem('ssoapproverlogin');
                                window.localStorage.removeItem('moduleSn');
                                window.localStorage.removeItem('ncType');
                                window.localStorage.removeItem('businessUnit');
                                window.localStorage.removeItem('groupId');
                                window.localStorage.removeItem('responsibleForAppr');
                                window.localStorage.removeItem('ncApprPk');
                                window.localStorage.removeItem('asmntOrder');
                                window.localStorage.removeItem('revision');
                                window.localStorage.removeItem('markNoNaAppr');
                                window.localStorage.removeItem('apprGroup');
                                window.localStorage.removeItem('dmApprPk');
                                window.localStorage.removeItem('docRev');
                                window.localStorage.removeItem('approvedBy');
                                window.localStorage.removeItem('presp');
                                window.localStorage.removeItem('asmntOrder');
                                window.localStorage.removeItem('approvalStatus');
                                window.localStorage.removeItem('isNew');
                                window.localStorage.removeItem('groupId');
                                window.localStorage.removeItem('caType');
                                window.localStorage.removeItem('caWhoResp');
                                window.localStorage.removeItem('caApprPk');
                                window.localStorage.removeItem('isInsert');
                                window.localStorage.removeItem('chsn');
                                window.localStorage.removeItem('chType');
                                window.localStorage.removeItem('chWhoResp');
                                window.localStorage.removeItem('chApprPk');
                                window.localStorage.removeItem('password');
                                window.localStorage.removeItem('newpassword');
                                window.localStorage.removeItem('confirmpassword');
                                window.localStorage.removeItem('chgPwNextLogin');
                                window.localStorage.removeItem('loginIdToChangePassword');
                                window.localStorage.removeItem('loginIdModify');
                                window.localStorage.removeItem('ncNumber');
                                window.localStorage.removeItem('siteCode');
                                window.localStorage.removeItem('supplierNumber');
                                window.localStorage.removeItem('securityGroups');
                                window.localStorage.removeItem('modLinkFrom');
                                window.localStorage.removeItem('modLinkPk');
                                window.localStorage.removeItem('supervisorLoginId');
                                window.localStorage.removeItem('validateSuperviseOverride');
                                window.localStorage.removeItem('overConsumptionAuthorizationFromTransactionModal');
                                window.localStorage.removeItem('overConsumptionWarningDetail');
                                window.localStorage.removeItem('inventoryItemNumbersTransactionIn');
                                window.localStorage.removeItem('whoApproved');
                                window.localStorage.removeItem('inventoryItemNumbersTransactionOut');
                                window.localStorage.removeItem('inventoryItemNumberSfeMatAlloc');
                                window.localStorage.removeItem('inventoryItemNumberTcmMatAlloc');
                                window.localStorage.removeItem('inventoryOverrideTransactionInItemNumbers');
                                window.localStorage.removeItem('inventoryOverrideTcmMatAllocItemNumbers');
                            }
                            let myuser = userService.validateUser( data.data );
                            console.log( "User Data let: ", myuser );
                            return myuser;
                        });
                        // var aUser = userService.validateUser(userObj);
                        return userObj;
                    }
                }
            } );
    } )
    .config( ( $logProvider ) => {
        "use strict";
        $logProvider.debuEnabled = true;
    } )
    .config( ( restServiceProvider ) => {
        //njp 8/2/2018 : Do not format following block. Build script specificaly search for this text and it will remove the base URL and leave it blank. Build script is not able to find formated text with whitespace.
        /* eslint-disable */
        restServiceProvider.setBaseUrl(environment.production ? '' : 'http://localhost:8080');
        restServiceProvider.setApiPath(environment.production ? './../../TipQAWeb/': '/TipQAWeb/');
        /* eslint-enable */
    } )
    .config( [ '$httpProvider', ConfigureHttpProvider ] )
    .config(function ($httpProvider) {
        $httpProvider.interceptors.push(requestInterceptor);
    })
    .directive( 'app', AppComponent )
    .directive( 'ngEnter', function () {
        return function ( scope, element, attrs ) {
            element.bind( "keydown keypress", function ( event ) {
                if ( event.which === 13 ) {
                    scope.$apply( function () {
                        scope.$eval( attrs.ngEnter );
                    } );

                    event.preventDefault();
                }
            } );
        };
    } )
    .directive('contenteditable', function() {
        return {
            "require":  'ngModel',
            "restrict": 'A',
            "link":     function(scope, elm, attr, ngModel) {
                function updateViewValue() {
                    if (this.contentEditable && this.contentEditable != 'false') {
                        //console.log( "elm: ", elm );
                        //console.log( "scope: ", scope );
                        //console.log( "ngModel: ", ngModel );
                        if (ngModel.$viewValue != null && ngModel.$viewValue != this.innerHTML ) {
                            ngModel.$setViewValue(this.innerHTML);
                        } else {
                            if (this.innerHTML != "" && ngModel.$viewValue != this.innerHTML) {
                                ngModel.$setViewValue(this.innerHTML);
                            }
                        }
                    }
                }
                //Or bind it to any other events
                elm.on('keyup', updateViewValue);
                scope.$on('$destroy', function() {
                    elm.off('keyup', updateViewValue);
                });
                elm.on('mouseout', updateViewValue);
                scope.$on('$destroy', function() {
                    elm.off('mouseout', updateViewValue);
                });
                ngModel.$render = function() {
                    elm.html(ngModel.$viewValue);
                };
            }
        };
    } )
    .run( [ 'PrintToConsole', function ( PrintToConsole ) {
        PrintToConsole.active = true;
    } ] )

    .run( ( $state, $rootScope, $templateCache ) => {
        "use strict";
        let deRegistrationCallback = $rootScope.$on( '$stateChangeError', function ( event, toState, toParams, fromState, fromParams, error ) {
            event.preventDefault();
            //offlineaudit no connection to server
            if ( toState.name == "app.auditprocess.offlineaudit" ) {
                window.location.href = "app/components/auditProcess/offlineAudit/offlineAuditFallBack.html";
            }
            //$state.get('error').error = error;
            if ( error === "NoPostMessageData" ) {
                $log.info( "Post Message not loaded yet. moving to a waiting state." );
                $state.go( 'waiting' ); //go to a waiting state, blank page like app.html
            } else {
                $state.go( 'error', { "data": error } );
            }
        } );

        $rootScope.$on( '$stateChangeSuccess', function ( event, toState, toParams, fromState, fromParams, error ) {
            event.preventDefault();
            $state.previousState = fromState;
            $rootScope.previousState = fromState.name;
            $rootScope.currentState = toState.name;
            $log.info( 'Calling LAYOUT set link' );
            Layout.setAngularJsSidebarMenuActiveLink( 'match', null, $state ); // activate selected link in the sidebar menu
            //scroll to top.
        } );
        $rootScope.$on( '$destroy', deRegistrationCallback );

        //Trying to resolve the problem of Chrome caching html.
        // //http://opensourcesoftwareandme.blogspot.com/2014/02/safely-prevent-template-caching-in-angularjs.html
        //Causes problems with ncReassign.
        // $rootScope.$on('$viewContentLoaded', function() {
        //     $templateCache.removeAll();
        // });
    } );

export default appModule;

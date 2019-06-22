// LINT_TAG 3B2A80AD90DC5949BAA494AA44FDB6EC3C01BF1D50768D8DC59B53F51DB4CDB6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import ncVoidFormComponent from './ncVoidForm.component';
import ncVoidFormService from './ncVoidForm.svc';

let ncvoidform = angular.module( 'ncvoidform', [
    'ui.router', 'ui.bootstrap', 'ngSanitize','app.common'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncvoid.ncvoidform', {
                //"abstract": true,
                "url":      '/ncvoidform',
                "template": '<ncvoidform></ncvoidform>'
            } );
    } )
    .directive( 'ncvoidform', ncVoidFormComponent )
    .factory( 'ncVoidFormService', ncVoidFormService.factory );
export default ncvoidform;
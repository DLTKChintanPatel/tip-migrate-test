// LINT_TAG 5117EC92A14457F4DEAE40B12EAB1E5870B0ACD26CE7176CF28BD265A0D6E205
// As we include all the HTML as part of the bundle ng-include will not be able to find the html files and will get 404 error
// So we have put the template html's as part of bundle. Then we need to put them  in templateCache to use by ng-include directive
// Please see the ng-include documentation from here: https://docs.angularjs.org/api/ng/directive/ngInclude
// And we follow the second method(include.js) from here to put html files in teplateCache : https://gist.github.com/Hypercubed/356e5f9cb356bfdfa721
// IMPORTANT: from now on any template that will be used using ng-include we should add it here and put it in templateCache

'use strict';
import angular from 'angular';
import changeLanguage from './admin/userpref/changeLanguage.html!text';
import enableLanguage from './admin/userpref/enableLanguage.html!text';
import changeBusinessUnit from './admin/businessUnit.html!text';
import changePassword from './admin/passwordMgmt.html!text';
import sessionTimeoutAndLogout from './admin/sessionTimeoutAndLogout.html!text';
import about from './admin/about.html!text';
import userPreference from './admin/userpref/userPreference.html!text';
import warningMessage from './global/warningMessage.html!text';
import licenseVerification from './global/licenseVerification.html!text';
import clockONOFFhandler from './sfe/clockONOFFhandler.html!text';
import ncCostPopup from './nc/ncCostPopup.html!text';
import auditTrail from './global/auditTrail.html!text';
import validationSetup from './global/validationSetup.html!text';
import validationTypeInfo from './global/validationTypeInfo.html!text';
import newUserDetect from './admin/newUserDetectAndLogout.html!text';
import appModule from './../../app';

appModule
    .run( function( $templateCache ) {
        $templateCache.put('./app/common/html/admin/userpref/changeLanguage.html', changeLanguage);
        $templateCache.put('./app/common/html/admin/userpref/enableLanguage.html', enableLanguage);
        $templateCache.put('./app/common/html/admin/businessUnit.html', changeBusinessUnit);
        $templateCache.put('./app/common/html/admin/passwordMgmt.html', changePassword);
        $templateCache.put('./app/common/html/admin/sessionTimeoutAndLogout.html', sessionTimeoutAndLogout);
        $templateCache.put('./app/common/html/admin/about.html', about);
        $templateCache.put('./app/common/html/admin/userpref/userPreference.html', userPreference);
        $templateCache.put('./app/common/html/global/warningMessage.html', warningMessage);
        $templateCache.put('./app/common/html/global/licenseVerification.html', licenseVerification);
        $templateCache.put('./app/common/html/sfe/clockONOFFhandler.html', clockONOFFhandler);
        $templateCache.put('./app/common/html/nc/ncCostPopup.html', ncCostPopup);
        $templateCache.put('./app/common/html/global/auditTrail.html', auditTrail);
        $templateCache.put('./app/common/html/global/validationSetup.html', validationSetup);
        $templateCache.put('./app/common/html/global/validationTypeInfo.html', validationTypeInfo);
        $templateCache.put('./app/common/html/admin/newUserDetectAndLogout.html', newUserDetect);
    } );

//export default templateCache;
// LINT_TAG 1717C853585BB8BF0CB9E268836769493E39084893B563478ECF94D1AF3976B6
// As we include all the HTML as part of the bundle ng-include will not be able to find the html files and will get 404 error
// So we have put the template html's as part of bundle. Then we need to put them  in templateCache to use by ng-include directive
// Please see the ng-include documentation from here: https://docs.angularjs.org/api/ng/directive/ngInclude
// And we follow the second method(include.js) from here to put html files in teplateCache : https://gist.github.com/Hypercubed/356e5f9cb356bfdfa721
// IMPORTANT: from now on any template that will be used using ng-include we should add it here and put it in templateCache

'use strict';
import angular from 'angular';
import changeLanguage from './admin/userpref/changeLanguage.html-modified.js';
import enableLanguage from './admin/userpref/enableLanguage.html-modified.js';
import changeBusinessUnit from './admin/businessUnit.html-modified.js';
import changePassword from './admin/passwordMgmt.html-modified.js';
import sessionTimeoutAndLogout from './admin/sessionTimeoutAndLogout.html-modified.js';
import about from './admin/about.html-modified.js';
import userPreference from './admin/userpref/userPreference.html-modified.js';
import warningMessage from './global/warningMessage.html-modified.js';
import licenseVerification from './global/licenseVerification.html-modified.js';
import clockONOFFhandler from './sfe/clockONOFFhandler.html-modified.js';
import ncCostPopup from './nc/ncCostPopup.html-modified.js';
import auditTrail from './global/auditTrail.html-modified.js';
import validationSetup from './global/validationSetup.html-modified.js';
import validationTypeInfo from './global/validationTypeInfo.html-modified.js';
import newUserDetect from './admin/newUserDetectAndLogout.html-modified.js';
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
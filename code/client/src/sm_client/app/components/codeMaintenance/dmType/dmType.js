// LINT_TAG B760C106704662E72305F78D81AA98D639BB6CEA2C7F2D6894646C0961518CA8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import dmtypeComponent from './dmType.component.js';
import dmtypeDomain from './dmType.domain';
import dmtypeService from './dmType.svc';

import dmTypeActivation from './dmTypeActivation/dmTypeActivation';
//import dmTypeUiConfig from './dmTypeUiConfig/dmTypeUiConfig';
import dmTypeIntegration from './dmTypeIntegration/dmTypeIntegration';
import dmTypeList from './dmTypeList/dmTypeList';
//import dmTypeCodeUsage from './dmTypeCodeUsage/dmTypeCodeUsage';
//import dmTypePopup from './dmTypePopup/dmTypePopup';
import dmTypeValidation from './dmTypeValidation/dmTypeValidation';
import dmTypeVoidRevReassign from './dmTypeVoidRevReassign/dmTypeVoidRevReassign';
import dmTypeApprovalGroup from './dmTypeApprovalGroup/dmTypeApprovalGroup';
//import dmTypeTaskPlanTemplate from './dmTypeTaskPlanTemplate/dmTypeTaskPlanTemplate';
import dmTypeCategoryRelation from './dmTypeCategoryRelation/dmtypecategoryrelation';
//import dmTypeProcessReportTypeRelation from './dmTypeProcessReportTypeRelation/dmTypeProcessReportTypeRelation';
//import dmTypeCauseCodeRelation from './dmTypeCauseCodeRelation/dmTypeCauseCodeRelation';
//import dmTypeDefectCodeRelation from './dmTypeDefectCodeRelation/dmTypeDefectCodeRelation';
//import dmTypeDispCodeRelation from './dmTypeDispCodeRelation/dmTypeDispCodeRelation';
import dmTypeComments from './dmTypeComments/dmTypeComments';
import dmTypeEscalation from './dmTypeEscalation/dmTypeEscalation';
import dmTypeHistory from './dmTypeHistory/dmTypeHistory';
import dmTypeCodeUsage from './dmTypeCodeUsage/dmTypeCodeUsage';
import dmTypeUiConfig from './dmTypeUiConfig/dmTypeUiConfig';
import notificationTemplateFindForm from '../../common/notificationTemplateFindForm/notificationTemplateFindForm';

let dmtype = angular.module( 'app.dmtype', [
    'ui.router',
    'ui.bootstrap',
    dmTypeList.name,
    dmTypeActivation.name,
    //dmTypeUiConfig.name,
    dmTypeIntegration.name,
    //dmTypeCodeUsage.name,
	//dmTypePopup.name,
    dmTypeValidation.name,
    dmTypeVoidRevReassign.name,
    dmTypeApprovalGroup.name,
    //dmTypeTaskPlanTemplate.name,
    dmTypeCategoryRelation.name,
    //dmTypeProcessReportTypeRelation.name,
    dmTypeComments.name,
    dmTypeEscalation.name,
    dmTypeHistory.name,
    dmTypeCodeUsage.name,
    dmTypeUiConfig.name,
    notificationTemplateFindForm.name
    //dmTypeCauseCodeRelation.name,
    //dmTypeDefectCodeRelation.name,
    //dmTypeDispCodeRelation.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype', {
                //"abstract": true,
                "url":      '/dmtype',
                "template": '<dmtype></dmtype>'
            } );
    } )
    .directive( 'dmtype', dmtypeComponent )
    .factory( 'dmtypedomain', dmtypeDomain.factory )
    .factory( 'dmtypeservice', dmtypeService.factory );
export default dmtype;
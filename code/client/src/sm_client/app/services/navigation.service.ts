import { Injectable } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ComponentReloadService } from './component-reload.service';
import { TipSharedService } from '../sharedTools/tipSharedService.service';
import { StateInfoService } from '../common/stateInfoService/stateInfoService.service';
/**
 * Navigation Service - Angular Router Utilities
 * 
 * This service provides Angular Router utilities and convenience methods for the TIP application.
 * Includes state-to-route mapping for legacy compatibility and modern Angular Router methods.
 * 
 * Migration Status: COMPLETE - Bridge layer removed, focused on Angular Router utilities
 * 
 * Features:
 * - Angular Router utility methods (navigate, navigateByUrl, goBack, reload)
 * - State-to-route mapping for legacy state name compatibility
 * - Current route and parameter access methods
 * - Integration with Angular Router guards and services
 * 
 * Usage Examples:
 * ```typescript
 * // Navigate using Angular Router paths (preferred)
 * navigationService.navigate(['/app/nonconformance/list'], {queryParams: {filter: 'active'}});
 * 
 * // Navigate by URL
 * navigationService.navigateByUrl('/app/dashboard');
 * 
 * // Get current route information
 * const currentState = navigationService.getCurrentState();
 * const params = navigationService.getCurrentParams();
 * 
 * // Legacy state name to route conversion (for compatibility)
 * const route = this.convertStateToRoute('app.nonconformance.list');
 * ```
 * 
 * Integration Notes: * - Works with AuthGuard and ModuleAccessGuard for security
 * - Integrates with Angular Router for all navigation operations
 * - Supports lazy loading of all feature modules
 * - Maintains session state and user context
 */
@Injectable({
    providedIn: 'root'
})
export class NavigationService {

  // State mapping from UI-Router state names to Angular Router paths
  // Comprehensive mapping covering all 40+ modules in the system
  private readonly stateToRouteMap: { [key: string]: string } = {
    
    // Accesscontrol module
    'app.accesscontrol': '/app/access-control',
    'app.accesscontrol.aclist': '/app/access-control/list',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupcmtyperel': '/app/access-control/acsecuritygroup/acsecuritygroupcmtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupdispcdrel': '/app/access-control/acsecuritygroup/acsecuritygroupdispcdrel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupdmtyperel': '/app/access-control/acsecuritygroup/acsecuritygroupdmtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupfmetyperel': '/app/access-control/acsecuritygroup/acsecuritygroupfmetyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupgttyperel': '/app/access-control/acsecuritygroup/acsecuritygroupgttyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygrouplist': '/app/access-control/acsecuritygroup/acsecuritygrouplist',
    'app.accesscontrol.acsecuritygroup.acsecuritygrouploginid': '/app/access-control/acsecuritygroup/acsecuritygrouploginid',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupnctyperel': '/app/access-control/acsecuritygroup/acsecuritygroupnctyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupquery': '/app/access-control/acsecuritygroup/acsecuritygroupquery',
    'app.accesscontrol.acsecuritygroup.acsecuritygrouprsktyperel': '/app/access-control/acsecuritygroup/acsecuritygrouprsktyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupsecurityview': '/app/access-control/acsecuritygroup/acsecuritygroupsecurityview',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupsprtyperel': '/app/access-control/acsecuritygroup/acsecuritygroupsprtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupamtyperel': '/app/access-control/acsecuritygroup/acsecuritygroupamtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupapprovalrel': '/app/access-control/acsecuritygroup/acsecuritygroupapprovalrel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupapqtyperel': '/app/access-control/acsecuritygroup/acsecuritygroupapqtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupcatyperel': '/app/access-control/acsecuritygroup/acsecuritygroupcatyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupchtyperel': '/app/access-control/acsecuritygroup/acsecuritygroupchtyperel',
    'app.accesscontrol.acsecuritygroup.itemmasteruiconfig': '/app/access-control/acsecuritygroup/itemmasteruiconfig',
    'app.accesscontrol.acsecuritygroup.itemmasteruiconfig.partnumber': '/app/access-control/acsecuritygroup/itemmasteruiconfig/partnumber',
    'app.accesscontrol.acsecuritygroup.itemmasteruiconfig.query': '/app/access-control/acsecuritygroup/itemmasteruiconfig/query',
    'app.accesscontrol.acworkday': '/app/access-control/acworkday',
    'app.accesscontrol.acworkday.acworkdayformview': '/app/access-control/acworkday/acworkdayformview',
    'app.accesscontrol.acworkday.acworkdaylist': '/app/access-control/acworkday/acworkdaylist',
    'app.accesscontrol.businessunitsetup': '/app/access-control/business-unit-setup',
    'app.accesscontrol.businessunitsetup.businessunitactivation': '/app/access-control/businessunitsetup/businessunitactivation',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler': '/app/access-control/businessunitsetup/businessunitcronscheduler',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitautosampling',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.agentlog': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitautosampling/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.schedule': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitautosampling/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitdpmresults',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults.agentlog': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitdpmresults/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults.schedule': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitdpmresults/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitemailintegration',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationescalation',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation.agentlog': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationescalation/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation.schedule': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationescalation/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationeventviewer': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationeventviewer',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationsmtpconfig': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationsmtpconfig',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.agentlog': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.maintainence': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/maintainence',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.options': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/options',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.schedule': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitletterdistribution',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution.agentlog': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitletterdistribution/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution.schedule': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitletterdistribution/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitpodetail',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.agentlog': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitpodetail/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.options': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitpodetail/options',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.schedule': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitpodetail/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitriroutings',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.agentlog': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitriroutings/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.options': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitriroutings/options',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.schedule': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitriroutings/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.agentlog': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.calculateSr': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult/calculate-sr',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.schedule': '/app/access-control/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult/schedule',
    'app.accesscontrol.businessunitsetup.businessunitintegration': '/app/access-control/businessunitsetup/businessunitintegration',
    'app.accesscontrol.businessunitsetup.businessunitinterface': '/app/access-control/businessunitsetup/businessunitinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitautomationinterface': '/app/access-control/businessunitsetup/businessunitinterface/businessunitautomationinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitdeltekinterface': '/app/access-control/businessunitsetup/businessunitinterface/businessunitdeltekinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitgeneralinterface': '/app/access-control/businessunitsetup/businessunitinterface/businessunitgeneralinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitoracleinterface': '/app/access-control/businessunitsetup/businessunitinterface/businessunitoracleinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitoutboundinterface': '/app/access-control/businessunitsetup/businessunitinterface/businessunitoutboundinterface',
    'app.accesscontrol.businessunitsetup.businessunitlist': '/app/access-control/business-unit-setup/list',
    'app.accesscontrol.businessunitsetup.businessunitsetupdetails': '/app/access-control/businessunitsetup/businessunitsetupdetails',
    'app.accesscontrol.globalproductparameters': '/app/access-control/globalproductparameters',
    'app.accesscontrol.globalproductparameters.globalproductparametersactivation': '/app/access-control/globalproductparameters/globalproductparametersactivation',
    'app.accesscontrol.globalproductparameters.globalproductparameterscomment': '/app/access-control/globalproductparameters/globalproductparameterscomment',
    'app.accesscontrol.globalproductparameters.globalproductparameterscompanysetup': '/app/access-control/globalproductparameters/globalproductparameterscompanysetup',
    'app.accesscontrol.globalproductparameters.globalproductparametersdmviewerlist': '/app/access-control/globalproductparameters/globalproductparametersdmviewerlist',
    'app.accesscontrol.globalproductparameters.globalproductparametershistory': '/app/access-control/globalproductparameters/globalproductparametershistory',
    'app.accesscontrol.globalproductparameters.globalproductparameterspasswordrequirements': '/app/access-control/globalproductparameters/globalproductparameterspasswordrequirements',
    'app.accesscontrol.importexportbusettings': '/app/access-control/importexportbusettings',
    'app.accesscontrol.loginid': '/app/access-control/login-id',
    'app.accesscontrol.loginid.currentbusinessunit': '/app/access-control/login-id/current-business-unit',
    'app.accesscontrol.loginid.exportlicenselist': '/app/access-control/login-id/export-license-list',
    'app.accesscontrol.loginid.loginiddetails': '/app/access-control/login-id/details',
    'app.accesscontrol.loginid.loginidlist': '/app/access-control/login-id/list',
    'app.accesscontrol.loginid.loginidprogramcodeaccess': '/app/access-control/login-id/program-code-access',
    'app.accesscontrol.loginid.loginidprojectaccess': '/app/access-control/login-id/project-access',
    'app.accesscontrol.loginid.loginidquery': '/app/access-control/login-id/query',
    'app.accesscontrol.loginid.loginidsecuritygrouplist': '/app/access-control/login-id/security-group-list',
    'app.accesscontrol.loginid.loginidsupplieraccess': '/app/access-control/login-id/supplier-access',
    'app.accesscontrol.menuitemaccess': '/app/access-control/menu-item-access',
    'app.accesscontrol.menuitemaccess.menuitemaccessdetails': '/app/access-control/menu-item-access/menuitemaccessdetails',
    'app.accesscontrol.menuitemaccess.securitygrouplist': '/app/access-control/menu-item-access/securitygrouplist',
    'app.accesscontrol.serverlogmaintenance': '/app/access-control/serverlogmaintenance',
    'app.accesscontrol.transactionlog': '/app/access-control/transactionlog',
    'app.accesscontrol.transactionlog.transactionloglist': '/app/access-control/transactionlog/transactionloglist',
    'app.accesscontrol.transactionlog.transactionlogquery': '/app/access-control/transactionlog/transactionlogquery',
    
    // Job Code module (Access Control - redirects to Training Management)
    'app.jobcode': '/app/training-management/tmjobtype',
    'app.jobcode.jobcodequery': '/app/training-management/tmjobtype/tmjobtypequery',
    'app.jobcode.jobcodelist': '/app/training-management/tmjobtype/tmjobtypelist',
    'app.jobcode.jobcodeformview': '/app/training-management/tmjobtype/tmjobtypeformview',
    
    // Personnel Class module (Access Control - redirects to Training Management)
    'app.personnelclass': '/app/training-management/tmpersonnelclass',
    'app.personnelclass.personnelclassquery': '/app/training-management/tmpersonnelclass/tmpersonnelclassquery',
    'app.personnelclass.personnelclasslist': '/app/training-management/tmpersonnelclass/tmpersonnelclasslist',
    'app.personnelclass.personnelclassformview': '/app/training-management/tmpersonnelclass/tmpersonnelclassformview',
    
    // Personnel Type module (Access Control - redirects to Training Management)
    'app.personneltype': '/app/training-management/tmpersonneltype',
    'app.personneltype.personneltypequery': '/app/training-management/tmpersonneltype/tmpersonneltypequery',
    'app.personneltype.personneltypelist': '/app/training-management/tmpersonneltype/tmpersonneltypelist',
    'app.personneltype.personneltypeformview': '/app/training-management/tmpersonneltype/tmpersonneltypeformview',
    
    // Advproductquality module
    'app.advproductquality': '/app/advanced-product-quality',
    'app.advproductquality.apqactionhistory': '/app/advanced-product-quality/action-history',
    'app.advproductquality.apqadministration': '/app/advanced-product-quality/administration',
    'app.advproductquality.apqapprovals': '/app/advanced-product-quality/approvals',
    'app.advproductquality.apqclosure': '/app/advanced-product-quality/closure',
    'app.advproductquality.apqidentification': '/app/advanced-product-quality/identification',
    'app.advproductquality.apqlist': '/app/advanced-product-quality/list',
    'app.advproductquality.apqprocessing': '/app/advanced-product-quality/processing',
    'app.advproductquality.apqreports': '/app/advanced-product-quality/reports',
    'app.advproductquality.apqtaskplan': '/app/advanced-product-quality/task-plan',
    
    // Amaudittypetocommonrelation module
    'app.amaudittypetocommonrelation': '/app/amaudittypetocommonrelation',
    'app.amaudittypetocommonrelation.amaudittypelist': '/app/amaudittypetocommonrelation/amaudittypelist',
    'app.amaudittypetocommonrelation.amaudittypequery': '/app/amaudittypetocommonrelation/amaudittypequery',
    'app.amaudittypetocommonrelation.amaudittypetocommoncrit': '/app/amaudittypetocommonrelation/amaudittypetocommoncrit',
    
    // Amcommoditytocommonrelation module
    'app.amcommoditytocommonrelation': '/app/amcommoditytocommonrelation',
    'app.amcommoditytocommonrelation.amcommoditycodelist': '/app/amcommoditytocommonrelation/amcommoditycodelist',
    'app.amcommoditytocommonrelation.amcommodityquery': '/app/amcommoditytocommonrelation/amcommodityquery',
    'app.amcommoditytocommonrelation.amcommoditytocommoncrit': '/app/amcommoditytocommonrelation/amcommoditytocommoncrit',
    
    // Amcommoncriteria module
    'app.amcommoncriteria': '/app/amcommoncriteria',
    'app.amcommoncriteria.amcommoncriteriadetail': '/app/amcommoncriteria/amcommoncriteriadetail',
    'app.amcommoncriteria.amcommoncriterialist': '/app/amcommoncriteria/amcommoncriterialist',
    'app.amcommoncriteria.amcommoncriteriaquery': '/app/amcommoncriteria/amcommoncriteriaquery',
    
    // Amescalation module
    'app.amescalation': '/app/amescalation',
    'app.amescalation.amescalationform': '/app/amescalation/amescalationform',
    'app.amescalation.amescalationlist': '/app/amescalation/amescalationlist',
    
    // Amnotificationtemplate module
    'app.amnotificationtemplate': '/app/amnotificationtemplate',
    
    // Ampartgrouptocommonrelation module
    'app.ampartgrouptocommonrelation': '/app/ampartgrouptocommonrelation',
    'app.ampartgrouptocommonrelation.ampartgrouplist': '/app/ampartgrouptocommonrelation/ampartgrouplist',
    'app.ampartgrouptocommonrelation.ampartgroupquery': '/app/ampartgrouptocommonrelation/ampartgroupquery',
    'app.ampartgrouptocommonrelation.ampartgrouptocommoncrit': '/app/ampartgrouptocommonrelation/ampartgrouptocommoncrit',
    
    // Ampassfailcode module
    'app.ampassfailcode': '/app/ampassfailcode',
    'app.ampassfailcode.ampassfailcodeformview': '/app/ampassfailcode/ampassfailcodeformview',
    'app.ampassfailcode.ampassfailcodelist': '/app/ampassfailcode/ampassfailcodelist',
    'app.ampassfailcode.ampassfailcodequery': '/app/ampassfailcode/ampassfailcodequery',
    
    // Amprocesstocommonrelation module
    'app.amprocesstocommonrelation': '/app/amprocesstocommonrelation',
    'app.amprocesstocommonrelation.amprocesscodelist': '/app/amprocesstocommonrelation/amprocesscodelist',
    'app.amprocesstocommonrelation.amprocessquery': '/app/amprocesstocommonrelation/amprocessquery',
    'app.amprocesstocommonrelation.amprocesstocommoncrit': '/app/amprocesstocommonrelation/amprocesstocommoncrit',
    
    // Amspecificcriteria module
    'app.amspecificcriteria': '/app/amspecificcriteria',
    'app.amspecificcriteria.amspecificcriteriaformview': '/app/amspecificcriteria/amspecificcriteriaformview',
    'app.amspecificcriteria.amspecificcriterialist': '/app/amspecificcriteria/amspecificcriterialist',
    'app.amspecificcriteria.amspecificcriteriaquery': '/app/amspecificcriteria/amspecificcriteriaquery',
    
    // Amtype module
    'app.amtype': '/app/amtype',
    'app.amtype.amtypeactivation': '/app/amtype/amtypeactivation',
    'app.amtype.amtypecomments': '/app/amtype/amtypecomments',
    'app.amtype.amtypecriteria': '/app/amtype/amtypecriteria',
    'app.amtype.amtypeescalation': '/app/amtype/amtypeescalation',
    'app.amtype.amtypeintegration': '/app/amtype/amtypeintegration',
    'app.amtype.amtypelist': '/app/amtype/amtypelist',
    'app.amtype.amtypepopup': '/app/amtype/amtypepopup',
    'app.amtype.amtyperelations': '/app/amtype/amtyperelations',
    'app.amtype.amtyperelations.amtypecatyperelation': '/app/amtype/amtyperelations/amtypecatyperelation',
    'app.amtype.amtyperelations.passorfailcoderelation': '/app/amtype/amtyperelations/passorfailcoderelation',
    'app.amtype.amtypeuiconfig': '/app/amtype/amtypeuiconfig',
    'app.amtype.amtypeuiconfig.identification': '/app/amtype/amtypeuiconfig/identification',
    'app.amtype.amtypeuiconfig.result': '/app/amtype/amtypeuiconfig/result',
    'app.amtype.amtypevalidation': '/app/amtype/amtypevalidation',
    
    // Approvalgroup module
    'app.approvalgroup': '/app/approvalgroup',
    'app.approvalgroup.approvalgroupformview': '/app/approvalgroup/approvalgroupformview',
    'app.approvalgroup.approvalgroupformview.amloginidrelation': '/app/approvalgroup/approvalgroupformview/amloginidrelation',
    'app.approvalgroup.approvalgroupformview.apprgrprelationoverview': '/app/approvalgroup/approvalgroupformview/apprgrprelationoverview',
    'app.approvalgroup.approvalgroupformview.apqloginidrelation': '/app/approvalgroup/approvalgroupformview/apqloginidrelation',
    'app.approvalgroup.approvalgroupformview.caloginidrelation': '/app/approvalgroup/approvalgroupformview/caloginidrelation',
    'app.approvalgroup.approvalgroupformview.chloginidrelation': '/app/approvalgroup/approvalgroupformview/chloginidrelation',
    'app.approvalgroup.approvalgroupformview.cmloginidrelation': '/app/approvalgroup/approvalgroupformview/cmloginidrelation',
    'app.approvalgroup.approvalgroupformview.dmloginidrelation': '/app/approvalgroup/approvalgroupformview/dmloginidrelation',
    'app.approvalgroup.approvalgroupformview.fmeloginidrelation': '/app/approvalgroup/approvalgroupformview/fmeloginidrelation',
    'app.approvalgroup.approvalgroupformview.ncloginidrelation': '/app/approvalgroup/approvalgroupformview/ncloginidrelation',
    'app.approvalgroup.approvalgroupformview.rskloginidrelation': '/app/approvalgroup/approvalgroupformview/rskloginidrelation',
    'app.approvalgroup.approvalgroupformview.sfeloginidrelation': '/app/approvalgroup/approvalgroupformview/sfeloginidrelation',
    'app.approvalgroup.approvalgroupformview.tmloginidrelation': '/app/approvalgroup/approvalgroupformview/tmloginidrelation',
    'app.approvalgroup.approvalgrouplist': '/app/approvalgroup/approvalgrouplist',
    'app.approvalgroup.approvalgroupquery': '/app/approvalgroup/approvalgroupquery',
    'app.approvalgroup.approvalgroupsupplieraccess': '/app/approvalgroup/approvalgroupsupplieraccess',
    
    // Apqescalation module
    'app.apqescalation': '/app/apqescalation',
    'app.apqescalation.apqescalationlist': '/app/apqescalation/apqescalationlist',
    'app.apqescalation.apqescalationquery': '/app/apqescalation/apqescalationquery',
    'app.apqescalation.apqescalationresult': '/app/apqescalation/apqescalationresult',
    
    // Apqnotificationtemplate module
    'app.apqnotificationtemplate': '/app/apqnotificationtemplate',
    
    // Apqprocessreporttype module
    'app.apqprocessreporttype': '/app/apqprocessreporttype',
    'app.apqprocessreporttype.apqprocessreporttypebodyandclosing': '/app/apqprocessreporttype/apqprocessreporttypebodyandclosing',
    'app.apqprocessreporttype.apqprocessreporttypegeneral': '/app/apqprocessreporttype/apqprocessreporttypegeneral',
    'app.apqprocessreporttype.apqprocessreporttypeintroduction': '/app/apqprocessreporttype/apqprocessreporttypeintroduction',
    'app.apqprocessreporttype.apqprocessreporttypelist': '/app/apqprocessreporttype/apqprocessreporttypelist',
    
    // Apqreports module
    'app.apqreports': '/app/apqreports',
    'app.apqreports.apqtrackingreport': '/app/apqreports/apqtrackingreport',
    
    // Apqtype module
    'app.apqtype': '/app/apqtype',
    'app.apqtype.apqtypeactivation': '/app/apqtype/apqtypeactivation',
    'app.apqtype.apqtypecomments': '/app/apqtype/apqtypecomments',
    'app.apqtype.apqtypelist': '/app/apqtype/apqtypelist',
    'app.apqtype.apqtypenotifications': '/app/apqtype/apqtypenotifications',
    'app.apqtype.apqtypenotifications.apqnotification': '/app/apqtype/apqtypenotifications/apqnotification',
    'app.apqtype.apqtypenotifications.apqtypeescalation': '/app/apqtype/apqtypenotifications/apqtypeescalation',
    'app.apqtype.apqtyperelations': '/app/apqtype/apqtyperelations',
    'app.apqtype.apqtyperelations.apqtyperelapprovalgroup': '/app/apqtype/apqtyperelations/apqtyperelapprovalgroup',
    'app.apqtype.apqtyperelations.apqtyperelprocessreport': '/app/apqtype/apqtyperelations/apqtyperelprocessreport',
    'app.apqtype.apqtyperelations.apqtypereltaskplantemplate': '/app/apqtype/apqtyperelations/apqtypereltaskplantemplate',
    'app.apqtype.apqtypeuiconfig': '/app/apqtype/apqtypeuiconfig',
    'app.apqtype.apqtypeuiconfig.apqclosure': '/app/apqtype/apqtypeuiconfig/apqclosure',
    'app.apqtype.apqtypeuiconfig.apqidentification': '/app/apqtype/apqtypeuiconfig/apqidentification',
    'app.apqtype.apqtypeuiconfig.apqprocessing': '/app/apqtype/apqtypeuiconfig/apqprocessing',
    'app.apqtype.apqtypevoidrevisionreassignment': '/app/apqtype/apqtypevoidrevisionreassignment',
    
    // Apqvoid module
    'app.apqvoid': '/app/apqvoid',
    'app.apqvoid.apqvoidform': '/app/apqvoid/apqvoidform',
    'app.apqvoid.apqvoidlist': '/app/apqvoid/apqvoidlist',
    'app.apqvoid.apqvoidquery': '/app/apqvoid/apqvoidquery',
    
    // Assetinventory module
    'app.assetinventory': '/app/assetinventory',
    'app.assetinventory.assetinventorylist': '/app/assetinventory/assetinventorylist',
    'app.assetinventory.assetinventoryquery': '/app/assetinventory/assetinventoryquery',
    
    // Assetrepair module
    'app.assetrepair': '/app/assetrepair',
    'app.assetrepair.assetrepairformview': '/app/assetrepair/assetrepairformview',
    'app.assetrepair.assetrepairlist': '/app/assetrepair/assetrepairlist',
    'app.assetrepair.assetrepairquery': '/app/assetrepair/assetrepairquery',
    
    // Assettransaction module
    'app.assettransaction': '/app/assettransaction',
    'app.assettransaction.assettransactionformview': '/app/assettransaction/assettransactionformview',
    'app.assettransaction.assettransactiongridview': '/app/assettransaction/assettransactiongridview',
    'app.assettransaction.assettransactionquery': '/app/assettransaction/assettransactionquery',
    
    // Auditadministration module
    'app.auditadministration': '/app/audit-administration',
    'app.auditadministration.amaudittypetocommonrelation': '/app/audit-administration/audit-type-common-relation',
    'app.auditadministration.amnotificationtemplate': '/app/audit-administration/notification-template',
    'app.auditadministration.ampassfailcode': '/app/audit-administration/pass-fail-code',
    'app.auditadministration.amspecificcriteria': '/app/audit-administration/specific-criteria',
    'app.auditadministration.amtocarelationreport': '/app/audit-administration/amtocarelationreport',
    'app.auditadministration.auditcompletionreport': '/app/audit-administration/auditcompletionreport',
    'app.auditadministration.auditschedulecalendarreport': '/app/audit-administration/auditschedulecalendarreport',
    'app.auditadministration.auditschedulereport': '/app/audit-administration/auditschedulereport',
    
    // Auditobjectivecomments module
    'app.auditobjectivecomments': '/app/auditobjectivecomments',
    'app.auditobjectivecomments.auditobjectivecommentsformview': '/app/auditobjectivecomments/auditobjectivecommentsformview',
    'app.auditobjectivecomments.auditobjectivecommentslist': '/app/auditobjectivecomments/auditobjectivecommentslist',
    'app.auditobjectivecomments.auditobjectivecommentsquery': '/app/auditobjectivecomments/auditobjectivecommentsquery',
    
    // Auditprocess module
    'app.auditprocess': '/app/audit-process',
    'app.auditprocess.auditidentification': '/app/audit-process/auditidentification',
    'app.auditprocess.auditlist': '/app/audit-process/list',
    'app.auditprocess.auditresult': '/app/audit-process/auditresult',
    'app.auditprocess.offlineaudit': '/app/audit-process/offlineaudit',
    
    // Caescalation module
    'app.caescalation': '/app/caescalation',
    'app.caescalation.caescalationformview': '/app/caescalation/caescalationformview',
    'app.caescalation.caescalationlist': '/app/caescalation/caescalationlist',
    'app.caescalation.caescalationquery': '/app/caescalation/caescalationquery',
    
    // Cahumanfactorycategory module
    'app.cahumanfactorycategory': '/app/cahumanfactorycategory',
    'app.cahumanfactorycategory.cahumanfactorycategoryformview': '/app/cahumanfactorycategory/cahumanfactorycategoryformview',
    'app.cahumanfactorycategory.cahumanfactorycategorylist': '/app/cahumanfactorycategory/cahumanfactorycategorylist',
    'app.cahumanfactorycategory.cahumanfactorycategoryquery': '/app/cahumanfactorycategory/cahumanfactorycategoryquery',
    
    // Caletter module
    'app.caletter': '/app/caletter',
    
    // Canotificationtemplate module
    'app.canotificationtemplate': '/app/canotificationtemplate',
    
    // Caprocessreporttype module
    'app.caprocessreporttype': '/app/caprocessreporttype',
    'app.caprocessreporttype.caprocessreporttypebodyandclosing': '/app/caprocessreporttype/caprocessreporttypebodyandclosing',
    'app.caprocessreporttype.caprocessreporttypegeneral': '/app/caprocessreporttype/caprocessreporttypegeneral',
    'app.caprocessreporttype.caprocessreporttypeintroduction': '/app/caprocessreporttype/caprocessreporttypeintroduction',
    'app.caprocessreporttype.caprocessreporttypelist': '/app/caprocessreporttype/caprocessreporttypelist',
    
    // Careports module
    'app.careports': '/app/careports',
    'app.careports.careportsactionpending': '/app/careports/careportsactionpending',
    'app.careports.careportsaging': '/app/careports/careportsaging',
    'app.careports.careportshistory': '/app/careports/careportshistory',
    'app.careports.careportslateletter': '/app/careports/careportslateletter',
    'app.careports.careportslisting': '/app/careports/careportslisting',
    'app.careports.careportspareto': '/app/careports/careportspareto',
    'app.careports.careportstoamrelation': '/app/careports/careportstoamrelation',
    'app.careports.careportstochrelation': '/app/careports/careportstochrelation',
    'app.careports.careportstoncrelation': '/app/careports/careportstoncrelation',
    'app.careports.caresponsepending': '/app/careports/caresponsepending',
    
    // Cataskplantemplate module
    'app.cataskplantemplate': '/app/cataskplantemplate',
    'app.cataskplantemplate.cataskplantemplateformview': '/app/cataskplantemplate/cataskplantemplateformview',
    'app.cataskplantemplate.cataskplantemplatelist': '/app/cataskplantemplate/cataskplantemplatelist',
    'app.cataskplantemplate.cataskplantemplatequery': '/app/cataskplantemplate/cataskplantemplatequery',
    
    // Catype module
    'app.catype': '/app/catype',
    'app.catype.activation': '/app/catype/activation',
    'app.catype.canotifications': '/app/catype/canotifications',
    'app.catype.canotifications.escalation': '/app/catype/canotifications/escalation',
    'app.catype.canotifications.notification': '/app/catype/canotifications/notification',
    'app.catype.capopup': '/app/catype/capopup',
    'app.catype.catypecomments': '/app/catype/catypecomments',
    'app.catype.catypelist': '/app/catype/catypelist',
    'app.catype.catyperelations': '/app/catype/catyperelations',
    'app.catype.catyperelations.catyperelapprovalgroup': '/app/catype/catyperelations/catyperelapprovalgroup',
    'app.catype.catyperelations.catyperelcategorycode': '/app/catype/catyperelations/catyperelcategorycode',
    'app.catype.catyperelations.catyperelcausecode': '/app/catype/catyperelations/catyperelcausecode',
    'app.catype.catyperelations.catyperelcorrectiveaction': '/app/catype/catyperelations/catyperelcorrectiveaction',
    'app.catype.catyperelations.catypereldefectlocation': '/app/catype/catyperelations/catypereldefectlocation',
    'app.catype.catyperelations.catyperelfactorycode': '/app/catype/catyperelations/catyperelfactorycode',
    'app.catype.catyperelations.catyperelprocesscode': '/app/catype/catyperelations/catyperelprocesscode',
    'app.catype.catyperelations.catyperelreporttype': '/app/catype/catyperelations/catyperelreporttype',
    'app.catype.catyperelations.catyperelstandardtext': '/app/catype/catyperelations/catyperelstandardtext',
    'app.catype.catyperelations.catypereltaskplantemplate': '/app/catype/catyperelations/catypereltaskplantemplate',
    'app.catype.catypeuiconfig': '/app/catype/catypeuiconfig',
    'app.catype.catypeuiconfig.cacausecorrectiveaction': '/app/catype/catypeuiconfig/cacausecorrectiveaction',
    'app.catype.catypeuiconfig.caclosure': '/app/catype/catypeuiconfig/caclosure',
    'app.catype.catypeuiconfig.cadiscrepancy': '/app/catype/catypeuiconfig/cadiscrepancy',
    'app.catype.catypeuiconfig.cafollowup': '/app/catype/catypeuiconfig/cafollowup',
    'app.catype.catypeuiconfig.caidentification': '/app/catype/catypeuiconfig/caidentification',
    'app.catype.codeusage': '/app/catype/codeusage',
    'app.catype.integration': '/app/catype/integration',
    'app.catype.validation': '/app/catype/validation',
    'app.catype.voidrevisionreassignment': '/app/catype/voidrevisionreassignment',
    
    // Cavoid module
    'app.cavoid': '/app/ca-void',
    'app.cavoid.cavoidform': '/app/ca-void/cavoidform',
    'app.cavoid.cavoidlist': '/app/ca-void/list',
    'app.cavoid.cavoidquery': '/app/ca-void/cavoidquery',
    
    // Changemanagement module
    'app.changemanagement': '/app/change-management',
    'app.changemanagement.cmactionhistory': '/app/change-management/cmactionhistory',
    'app.changemanagement.cmapprovals': '/app/change-management/cmapprovals',
    'app.changemanagement.cmclosure': '/app/change-management/cmclosure',
    'app.changemanagement.cmidentification': '/app/change-management/cmidentification',
    'app.changemanagement.cmlist': '/app/change-management/list',
    'app.changemanagement.cmprocessing': '/app/change-management/cmprocessing',
    'app.changemanagement.cmtaskplan': '/app/change-management/cmtaskplan',
    
    // Charmanagement module
    'app.charmanagement': '/app/characteristic-management',
    'app.charmanagement.charlist': '/app/characteristic-management/list',
    'app.charmanagement.charmanagementformview': '/app/characteristic-management/charmanagementformview',
    'app.charmanagement.charmanagementlist': '/app/characteristic-management/charmanagementlist',
    'app.charmanagement.charmanagementquery': '/app/characteristic-management/charmanagementquery',
    
    // Chlettertype module
    'app.chlettertype': '/app/chlettertype',
    'app.chlettertype.chlettertypeclosing': '/app/chlettertype/chlettertypeclosing',
    'app.chlettertype.chlettertypegeneral': '/app/chlettertype/chlettertypegeneral',
    'app.chlettertype.chlettertypeintroduction': '/app/chlettertype/chlettertypeintroduction',
    'app.chlettertype.chlettertypelist': '/app/chlettertype/chlettertypelist',
    
    // Chnotificationtemplate module
    'app.chnotificationtemplate': '/app/chnotificationtemplate',
    
    // Chpersonorapprovalgroup module
    'app.chpersonorapprovalgroup': '/app/chpersonorapprovalgroup',
    'app.chpersonorapprovalgroup.chpersonorapprovalgrouplist': '/app/chpersonorapprovalgroup/chpersonorapprovalgrouplist',
    'app.chpersonorapprovalgroup.chpersonorapprovalgroupquery': '/app/chpersonorapprovalgroup/chpersonorapprovalgroupquery',
    
    // Chprocessreporttype module
    'app.chprocessreporttype': '/app/chprocessreporttype',
    'app.chprocessreporttype.chprocessreporttypebodyandclosing': '/app/chprocessreporttype/chprocessreporttypebodyandclosing',
    'app.chprocessreporttype.chprocessreporttypegeneral': '/app/chprocessreporttype/chprocessreporttypegeneral',
    'app.chprocessreporttype.chprocessreporttypeintroduction': '/app/chprocessreporttype/chprocessreporttypeintroduction',
    'app.chprocessreporttype.chprocessreporttypelist': '/app/chprocessreporttype/chprocessreporttypelist',
    
    // Chreports module
    'app.chreports': '/app/chreports',
    'app.chreports.chletter': '/app/chreports/chletter',
    'app.chreports.chlisting': '/app/chreports/chlisting',
    'app.chreports.chpareto': '/app/chreports/chpareto',
    'app.chreports.chtocarelation': '/app/chreports/chtocarelation',
    'app.chreports.chtoncrelation': '/app/chreports/chtoncrelation',
    
    // Chtype module
    'app.chtype': '/app/chtype',
    'app.chtype.chactivation': '/app/chtype/chactivation',
    'app.chtype.chcodeusage': '/app/chtype/chcodeusage',
    'app.chtype.chcodeusage.chforcecodeusage': '/app/chtype/chcodeusage/chforcecodeusage',
    'app.chtype.chcodeusage.chgeneralcodeusage': '/app/chtype/chcodeusage/chgeneralcodeusage',
    'app.chtype.chdefaults': '/app/chtype/chdefaults',
    'app.chtype.chintegration': '/app/chtype/chintegration',
    'app.chtype.chtypecomments': '/app/chtype/chtypecomments',
    'app.chtype.chtypeescalation': '/app/chtype/chtypeescalation',
    'app.chtype.chtypelist': '/app/chtype/chtypelist',
    'app.chtype.chtypepopup': '/app/chtype/chtypepopup',
    'app.chtype.chtyperelations': '/app/chtype/chtyperelations',
    'app.chtype.chtyperelations.chtyperelapprovalgroup': '/app/chtype/chtyperelations/chtyperelapprovalgroup',
    'app.chtype.chtyperelations.chtyperelcatype': '/app/chtype/chtyperelations/chtyperelcatype',
    'app.chtype.chtyperelations.chtyperelcausecode': '/app/chtype/chtyperelations/chtyperelcausecode',
    'app.chtype.chtyperelations.chtyperelcomplaintcode': '/app/chtype/chtyperelations/chtyperelcomplaintcode',
    'app.chtype.chtyperelations.chtyperelprocessreporttype': '/app/chtype/chtyperelations/chtyperelprocessreporttype',
    'app.chtype.chtyperelations.chtyperelproductgroup': '/app/chtype/chtyperelations/chtyperelproductgroup',
    'app.chtype.chtyperelations.chtyperelproductsubgroup': '/app/chtype/chtyperelations/chtyperelproductsubgroup',
    'app.chtype.chtyperelations.chtyperelprogramcode': '/app/chtype/chtyperelations/chtyperelprogramcode',
    'app.chtype.chtyperelations.chtyperelsourcecode': '/app/chtype/chtyperelations/chtyperelsourcecode',
    'app.chtype.chtypeuiconfig': '/app/chtype/chtypeuiconfig',
    'app.chtype.chtypeuiconfig.causecorrectiveaction': '/app/chtype/chtypeuiconfig/causecorrectiveaction',
    'app.chtype.chtypeuiconfig.closure': '/app/chtype/chtypeuiconfig/closure',
    'app.chtype.chtypeuiconfig.evaluation': '/app/chtype/chtypeuiconfig/evaluation',
    'app.chtype.chtypeuiconfig.identification': '/app/chtype/chtypeuiconfig/identification',
    'app.chtype.chtypeuiconfig.productcomplaint': '/app/chtype/chtypeuiconfig/productcomplaint',
    'app.chtype.chvoidrevisionreassignment': '/app/chtype/chvoidrevisionreassignment',
    
    // Chvoidcomplaint module
    'app.chvoidcomplaint': '/app/chvoidcomplaint',
    'app.chvoidcomplaint.chvoidcomplaintform': '/app/chvoidcomplaint/chvoidcomplaintformview',
    'app.chvoidcomplaint.chvoidcomplaintlist': '/app/chvoidcomplaint/chvoidcomplaintlist',
    'app.chvoidcomplaint.chvoidcomplaintquery': '/app/chvoidcomplaint/chvoidcomplaintquery',
    
    // Cmescalation module
    'app.chescalation': '/app/cmescalation',
    'app.chescalation.chescalationquery': '/app/cmescalation/cmescalationquery',
    'app.chescalation.chescalationlist': '/app/cmescalation/cmescalationlist',
    'app.chescalation.chescalationformview': '/app/cmescalation/cmescalationformview',
    'app.cmescalation': '/app/cmescalation',
    'app.cmescalation.cmescalationformview': '/app/cmescalation/cmescalationformview',
    'app.cmescalation.cmescalationlist': '/app/cmescalation/cmescalationlist',
    'app.cmescalation.cmescalationquery': '/app/cmescalation/cmescalationquery',
    
    // Cmnotificationtemplate module
    'app.cmnotificationtemplate': '/app/cmnotificationtemplate',
    
    // Cmprocessreporttype module
    'app.cmprocessreporttype': '/app/cmprocessreporttype',
    'app.cmprocessreporttype.cmprocessreporttypebodyandclosing': '/app/cmprocessreporttype/cmprocessreporttypebodyandclosing',
    'app.cmprocessreporttype.cmprocessreporttypegeneral': '/app/cmprocessreporttype/cmprocessreporttypegeneral',
    'app.cmprocessreporttype.cmprocessreporttypeintroduction': '/app/cmprocessreporttype/cmprocessreporttypeintroduction',
    'app.cmprocessreporttype.cmprocessreporttypelist': '/app/cmprocessreporttype/cmprocessreporttypelist',
    
    // Cmreports module
    'app.cmreports': '/app/cmreports',
    'app.cmreports.cmtrackingreport': '/app/cmreports/cmtrackingreport',
    
    // Cmtype module
    'app.cmtype': '/app/cmtype',
    'app.cmtype.cmtypeactivation': '/app/cmtype/cmtypeactivation',
    'app.cmtype.cmtypecomments': '/app/cmtype/cmtypecomments',
    'app.cmtype.cmtypeintegration': '/app/cmtype/cmtypeintegration',
    'app.cmtype.cmtypeintegration.cmtypeintegrationintegration': '/app/cmtype/cmtypeintegration/cmtypeintegrationintegration',
    'app.cmtype.cmtypeintegration.cmtypemoduleintegration': '/app/cmtype/cmtypeintegration/cmtypemoduleintegration',
    'app.cmtype.cmtypelist': '/app/cmtype/cmtypelist',
    'app.cmtype.cmtypenotifications': '/app/cmtype/cmtypenotifications',
    'app.cmtype.cmtypenotifications.cmtypeescalation': '/app/cmtype/cmtypenotifications/cmtypeescalation',
    'app.cmtype.cmtypenotifications.cmtypenotification': '/app/cmtype/cmtypenotifications/cmtypenotification',
    'app.cmtype.cmtyperelations': '/app/cmtype/cmtyperelations',
    'app.cmtype.cmtyperelations.cmtyperelapprovalgroup': '/app/cmtype/cmtyperelations/cmtyperelapprovalgroup',
    'app.cmtype.cmtyperelations.cmtyperelcatype': '/app/cmtype/cmtyperelations/cmtyperelcatype',
    'app.cmtype.cmtyperelations.cmtyperelprocessreport': '/app/cmtype/cmtyperelations/cmtyperelprocessreport',
    'app.cmtype.cmtyperelations.cmtypereltaskplantemplate': '/app/cmtype/cmtyperelations/cmtypereltaskplantemplate',
    'app.cmtype.cmtypeuiconfig': '/app/cmtype/cmtypeuiconfig',
    'app.cmtype.cmtypeuiconfig.cmclosure': '/app/cmtype/cmtypeuiconfig/cmclosure',
    'app.cmtype.cmtypeuiconfig.cmidentification': '/app/cmtype/cmtypeuiconfig/cmidentification',
    'app.cmtype.cmtypeuiconfig.cmprocessing': '/app/cmtype/cmtypeuiconfig/cmprocessing',
    'app.cmtype.cmtypevalidation': '/app/cmtype/cmtypevalidation',
    'app.cmtype.cmtypevoidrevisionreassign': '/app/cmtype/cmtypevoidrevisionreassign',
    
    // Codemaintenance module
    'app.codemaintenance': '/app/code-maintenance',
    'app.codemaintenance.action': '/app/code-maintenance/action',
    'app.codemaintenance.action.actionformview': '/app/code-maintenance/action/actionformview',
    'app.codemaintenance.action.actionlist': '/app/code-maintenance/action/actionlist',
    'app.codemaintenance.action.actionquery': '/app/code-maintenance/action/actionquery',
    'app.codemaintenance.allocationstatus': '/app/code-maintenance/allocationstatus',
    'app.codemaintenance.allocationstatus.allocationstatusformview': '/app/code-maintenance/allocationstatus/allocationstatusformview',
    'app.codemaintenance.allocationstatus.allocationstatuslist': '/app/code-maintenance/allocationstatus/allocationstatuslist',
    'app.codemaintenance.apprreject': '/app/code-maintenance/apprreject',
    'app.codemaintenance.apprreject.apprrejectformview': '/app/code-maintenance/apprreject/apprrejectformview',
    'app.codemaintenance.apprreject.apprrejectlist': '/app/code-maintenance/apprreject/apprrejectlist',
    'app.codemaintenance.apprreject.apprrejectquery': '/app/code-maintenance/apprreject/apprrejectquery',
    'app.codemaintenance.assetcategory': '/app/code-maintenance/assetcategory',
    'app.codemaintenance.assetcategory.assetcategoryformview': '/app/code-maintenance/assetcategory/assetcategoryformview',
    'app.codemaintenance.assetcategory.assetcategorylist': '/app/code-maintenance/assetcategory/assetcategorylist',
    'app.codemaintenance.assetcategory.assetcategoryquery': '/app/code-maintenance/assetcategory/assetcategoryquery',
    'app.codemaintenance.assetclassification': '/app/code-maintenance/assetclassification',
    'app.codemaintenance.assetclassification.assetclassificationformview': '/app/code-maintenance/assetclassification/assetclassificationformview',
    'app.codemaintenance.assetclassification.assetclassificationlist': '/app/code-maintenance/assetclassification/assetclassificationlist',
    'app.codemaintenance.assetclassification.assetclassificationquery': '/app/code-maintenance/assetclassification/assetclassificationquery',
    'app.codemaintenance.assetcriticalitycode': '/app/code-maintenance/assetcriticalitycode',
    'app.codemaintenance.assetcriticalitycode.assetcriticalitycodeformview': '/app/code-maintenance/assetcriticalitycode/assetcriticalitycodeformview',
    'app.codemaintenance.assetcriticalitycode.assetcriticalitycodelist': '/app/code-maintenance/assetcriticalitycode/assetcriticalitycodelist',
    'app.codemaintenance.assetcriticalitycode.assetcriticalitycodequery': '/app/code-maintenance/assetcriticalitycode/assetcriticalitycodequery',
    'app.codemaintenance.assetfamily': '/app/code-maintenance/assetfamily',
    'app.codemaintenance.assetfamily.assetfamilyformview': '/app/code-maintenance/assetfamily/assetfamilyformview',
    'app.codemaintenance.assetfamily.assetfamilylist': '/app/code-maintenance/assetfamily/assetfamilylist',
    'app.codemaintenance.assetfamily.assetfamilyquery': '/app/code-maintenance/assetfamily/assetfamilyquery',
    'app.codemaintenance.assetlimitation': '/app/code-maintenance/assetlimitation',
    'app.codemaintenance.assetlimitation.assetlimitationformview': '/app/code-maintenance/assetlimitation/assetlimitationformview',
    'app.codemaintenance.assetlimitation.assetlimitationlist': '/app/code-maintenance/assetlimitation/assetlimitationlist',
    'app.codemaintenance.assetlimitation.assetlimitationquery': '/app/code-maintenance/assetlimitation/assetlimitationquery',
    'app.codemaintenance.assetstatus': '/app/code-maintenance/assetstatus',
    'app.codemaintenance.assetstatus.assetstatusformview': '/app/code-maintenance/assetstatus/assetstatusformview',
    'app.codemaintenance.assetstatus.assetstatuslist': '/app/code-maintenance/assetstatus/assetstatuslist',
    'app.codemaintenance.assetstatus.assetstatusquery': '/app/code-maintenance/assetstatus/assetstatusquery',
    'app.codemaintenance.binlocation': '/app/code-maintenance/binlocation',
    'app.codemaintenance.binlocation.binlocationformview': '/app/code-maintenance/binlocation/binlocationformview',
    'app.codemaintenance.binlocation.binlocationlist': '/app/code-maintenance/binlocation/binlocationlist',
    'app.codemaintenance.binlocation.binlocationquery': '/app/code-maintenance/binlocation/binlocationquery',
    'app.codemaintenance.capabilitycode': '/app/code-maintenance/capabilitycode',
    'app.codemaintenance.capabilitycode.capabilitycodeformview': '/app/code-maintenance/capabilitycode/capabilitycodeformview',
    'app.codemaintenance.capabilitycode.capabilitycodelist': '/app/code-maintenance/capabilitycode/capabilitycodelist',
    'app.codemaintenance.capabilitycode.capabilitycodequery': '/app/code-maintenance/capabilitycode/capabilitycodequery',
    'app.codemaintenance.causecode': '/app/code-maintenance/causecode',
    'app.codemaintenance.causecode.causecodeformview': '/app/code-maintenance/causecode/causecodeformview',
    'app.codemaintenance.causecode.causecodelist': '/app/code-maintenance/causecode/causecodelist',
    'app.codemaintenance.causecode.causecodequery': '/app/code-maintenance/causecode/causecodequery',
    'app.codemaintenance.changeclassification': '/app/codemaintenance/changeclassification',
    'app.codemaintenance.changeclassification.changeclassificationquery': '/app/codemaintenance/changeclassification/changeclassificationquery',
    'app.codemaintenance.changeclassification.changeclassificationformview': '/app/codemaintenance/changeclassification/changeclassificationformview',
    'app.codemaintenance.changeclassification.changeclassificationlist': '/app/codemaintenance/changeclassification/changeclassificationlist',
    'app.codemaintenance.changedisposition': '/app/codemaintenance/changedisposition',
    'app.codemaintenance.changedisposition.changedispositionquery': '/app/codemaintenance/changedisposition/changedispositionquery',
    'app.codemaintenance.changedisposition.changedispositionformview': '/app/codemaintenance/changedisposition/changedispositionformview',
    'app.codemaintenance.changedisposition.changedispositionlist': '/app/codemaintenance/changedisposition/changedispositionlist',
    'app.codemaintenance.changepriority': '/app/codemaintenance/changepriority',
    'app.codemaintenance.changepriority.changepriorityquery': '/app/codemaintenance/changepriority/changepriorityquery',
    'app.codemaintenance.changepriority.changepriorityformview': '/app/codemaintenance/changepriority/changepriorityformview',
    'app.codemaintenance.changepriority.changeprioritylist': '/app/codemaintenance/changepriority/changeprioritylist',
    'app.cmvoid': '/app/cmvoid',
    'app.cmvoid.cmvoidquery': '/app/cmvoid/cmvoidquery',
    'app.cmvoid.cmvoidlist': '/app/cmvoid/cmvoidlist',
    'app.cmvoid.cmvoidformview': '/app/cmvoid/cmvoidformview',
    'app.cmvoid.cmvoidform': '/app/cmvoid/cmvoidformview',
    'app.codemaintenance.general': '/app/codemaintenance/general',
    'app.codemaintenance.general.generalquery': '/app/codemaintenance/general/generalquery',
    'app.codemaintenance.general.generallist': '/app/codemaintenance/general/generallist',
    'app.codemaintenance.general.generalformview': '/app/codemaintenance/general/generalformview',
    'app.codemaintenance.notificationtemplate': '/app/codemaintenance/notificationtemplate',
    'app.codemaintenance.countrycode': '/app/code-maintenance/countrycode',
    'app.codemaintenance.countrycode.countrycodeformview': '/app/code-maintenance/countrycode/countrycodeformview',
    'app.codemaintenance.countrycode.countrycodelist': '/app/code-maintenance/countrycode/countrycodelist',
    'app.codemaintenance.countrycode.countrycodequery': '/app/code-maintenance/countrycode/countrycodequery',
    'app.codemaintenance.department': '/app/code-maintenance/department',
    'app.codemaintenance.department.departmentformview': '/app/code-maintenance/department/departmentformview',
    'app.codemaintenance.department.departmentlist': '/app/code-maintenance/department/departmentlist',
    'app.codemaintenance.department.departmentquery': '/app/code-maintenance/department/departmentquery',
    'app.codemaintenance.exportclassification': '/app/code-maintenance/exportclassification',
    'app.codemaintenance.exportclassification.exportclassificationformview': '/app/code-maintenance/exportclassification/exportclassificationformview',
    'app.codemaintenance.exportclassification.exportclassificationlist': '/app/code-maintenance/exportclassification/exportclassificationlist',
    'app.codemaintenance.exportclassification.exportclassificationquery': '/app/code-maintenance/exportclassification/exportclassificationquery',
    'app.codemaintenance.exportlicense': '/app/code-maintenance/exportlicense',
    'app.codemaintenance.exportlicense.exportlicensecountrycoderel': '/app/code-maintenance/exportlicense/exportlicensecountrycoderel',
    'app.codemaintenance.exportlicense.exportlicenseformview': '/app/code-maintenance/exportlicense/exportlicenseformview',
    'app.codemaintenance.exportlicense.exportlicenselist': '/app/code-maintenance/exportlicense/exportlicenselist',
    'app.codemaintenance.exportlicense.exportlicenseloginidrel': '/app/code-maintenance/exportlicense/exportlicenseloginidrel',
    'app.codemaintenance.exportlicense.exportlicensepartnumberrel': '/app/code-maintenance/exportlicense/exportlicensepartnumberrel',
    'app.codemaintenance.exportlicense.exportlicensequery': '/app/code-maintenance/exportlicense/exportlicensequery',
    'app.codemaintenance.cmlist': '/app/code-maintenance/list',
    'app.codemaintenance.project.projectquery': '/app/code-maintenance/project/projectquery',
    'app.codemaintenance.qualitativeindicator': '/app/code-maintenance/qualitativeindicator',
    'app.codemaintenance.qualitativeindicator.qualitativeindicatorformview': '/app/code-maintenance/qualitativeindicator/qualitativeindicatorformview',
    'app.codemaintenance.qualitativeindicator.qualitativeindicatorlist': '/app/code-maintenance/qualitativeindicator/qualitativeindicatorlist',
    'app.codemaintenance.qualitativeindicator.qualitativeindicatorquery': '/app/code-maintenance/qualitativeindicator/qualitativeindicatorquery',
    'app.codemaintenance.recordlock': '/app/code-maintenance/recordlock',
    'app.codemaintenance.recordlock.recordlockformview': '/app/code-maintenance/recordlock/recordlockformview',
    'app.codemaintenance.recordlock.recordlocklist': '/app/code-maintenance/recordlock/recordlocklist',
    'app.codemaintenance.recordlock.recordlockquery': '/app/code-maintenance/recordlock/recordlockquery',
    'app.codemaintenance.reorderpoint': '/app/code-maintenance/reorderpoint',
    'app.codemaintenance.repair': '/app/code-maintenance/repair',
    'app.codemaintenance.repair.repairformview': '/app/code-maintenance/repair/repairformview',
    'app.codemaintenance.repair.repairlist': '/app/code-maintenance/repair/repairlist',
    'app.codemaintenance.repair.repairquery': '/app/code-maintenance/repair/repairquery',
    'app.codemaintenance.repairorder': '/app/code-maintenance/repairorder',
    'app.codemaintenance.repairorder.repairorderformview': '/app/code-maintenance/repairorder/repairorderformview',
    'app.codemaintenance.repairorder.repairorderlist': '/app/code-maintenance/repairorder/repairorderlist',
    'app.codemaintenance.repairorder.repairorderquery': '/app/code-maintenance/repairorder/repairorderquery',
    'app.codemaintenance.repairorder.repairorderworkorders': '/app/code-maintenance/repairorder/repairorderworkorders',
    'app.codemaintenance.sampleadjust': '/app/code-maintenance/sampleadjust',
    'app.codemaintenance.sampleadjust.sampleadjustformview': '/app/code-maintenance/sampleadjust/sampleadjustformview',
    'app.codemaintenance.sampleadjust.sampleadjustlist': '/app/code-maintenance/sampleadjust/sampleadjustlist',
    'app.codemaintenance.sampleadjust.sampleadjustquery': '/app/code-maintenance/sampleadjust/sampleadjustquery',
    'app.codemaintenance.samplemethod': '/app/code-maintenance/samplemethod',
    'app.codemaintenance.samplemethod.samplemethodformview': '/app/code-maintenance/samplemethod/samplemethodformview',
    'app.codemaintenance.samplemethod.samplemethodlist': '/app/code-maintenance/samplemethod/samplemethodlist',
    'app.codemaintenance.samplemethodtosamplesize': '/app/code-maintenance/samplemethodtosamplesize',
    'app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizeformview': '/app/code-maintenance/samplemethodtosamplesize/samplemethodtosamplesizeformview',
    'app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizelist': '/app/code-maintenance/samplemethodtosamplesize/samplemethodtosamplesizelist',
    'app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizequery': '/app/code-maintenance/samplemethodtosamplesize/samplemethodtosamplesizequery',
    'app.codemaintenance.sfeworkorderpriority': '/app/code-maintenance/sfeworkorderpriority',
    'app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityformview': '/app/code-maintenance/sfeworkorderpriority/sfeworkorderpriorityformview',
    'app.codemaintenance.sfeworkorderpriority.sfeworkorderprioritylist': '/app/code-maintenance/sfeworkorderpriority/sfeworkorderprioritylist',
    'app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityquery': '/app/code-maintenance/sfeworkorderpriority/sfeworkorderpriorityquery',
    'app.codemaintenance.sourcecode': '/app/code-maintenance/sourcecode',
    'app.codemaintenance.sourcecode.sourcecodeformview': '/app/code-maintenance/sourcecode/sourcecodeformview',
    'app.codemaintenance.sourcecode.sourcecodelist': '/app/code-maintenance/sourcecode/sourcecodelist',
    'app.codemaintenance.sourcecode.sourcecodequery': '/app/code-maintenance/sourcecode/sourcecodequery',
    'app.codemaintenance.customertype': '/app/code-maintenance/customertype',
    'app.codemaintenance.customertype.customertypeformview': '/app/code-maintenance/customertype/customertypeformview',
    'app.codemaintenance.customertype.customertypelist': '/app/code-maintenance/customertype/customertypelist',
    'app.codemaintenance.customertype.customertypequery': '/app/code-maintenance/customertype/customertypequery',
    'app.codemaintenance.environment': '/app/code-maintenance/environment',
    'app.codemaintenance.environment.environmentformview': '/app/code-maintenance/environment/environmentformview',
    'app.codemaintenance.environment.environmentlist': '/app/code-maintenance/environment/environmentlist',
    'app.codemaintenance.environment.environmentquery': '/app/code-maintenance/environment/environmentquery',
    'app.codemaintenance.eventlocation': '/app/code-maintenance/eventlocation',
    'app.codemaintenance.eventlocation.eventlocationformview': '/app/code-maintenance/eventlocation/eventlocationformview',
    'app.codemaintenance.eventlocation.eventlocationlist': '/app/code-maintenance/eventlocation/eventlocationlist',
    'app.codemaintenance.eventlocation.eventlocationquery': '/app/code-maintenance/eventlocation/eventlocationquery',
    'app.codemaintenance.manufacturersite': '/app/code-maintenance/manufacturersite',
    'app.codemaintenance.manufacturersite.manufacturersiteformview': '/app/code-maintenance/manufacturersite/manufacturersiteformview',
    'app.codemaintenance.manufacturersite.manufacturersitelist': '/app/code-maintenance/manufacturersite/manufacturersitelist',
    'app.codemaintenance.manufacturersite.manufacturersitequery': '/app/code-maintenance/manufacturersite/manufacturersitequery',
    'app.codemaintenance.costworktype': '/app/code-maintenance/costworktype',
    'app.codemaintenance.costworktype.costworktypeformview': '/app/code-maintenance/costworktype/costworktypeformview',
    'app.codemaintenance.costworktype.costworktypelist': '/app/code-maintenance/costworktype/costworktypelist',
    'app.codemaintenance.costworktype.costworktypequery': '/app/code-maintenance/costworktype/costworktypequery',
    'app.codemaintenance.specificinstruction': '/app/code-maintenance/specificinstruction',
    'app.codemaintenance.specificinstruction.specificinstructiondetails': '/app/code-maintenance/specificinstruction/specificinstructiondetails',
    'app.codemaintenance.specificinstruction.specificinstructionlist': '/app/code-maintenance/specificinstruction/specificinstructionlist',
    'app.codemaintenance.specificinstruction.specificinstructionquery': '/app/code-maintenance/specificinstruction/specificinstructionquery',
    'app.codemaintenance.specificinstructionapprovals': '/app/code-maintenance/specificinstructionapprovals',
    'app.codemaintenance.standardclosure': '/app/code-maintenance/standardclosure',
    'app.codemaintenance.standardclosure.standardclosureformview': '/app/code-maintenance/standardclosure/standardclosureformview',
    'app.codemaintenance.standardclosure.standardclosurelist': '/app/code-maintenance/standardclosure/standardclosurelist',
    'app.codemaintenance.standardclosure.standardclosurequery': '/app/code-maintenance/standardclosure/standardclosurequery',
    'app.codemaintenance.standarddisposition': '/app/code-maintenance/standarddisposition',
    'app.codemaintenance.standarddisposition.standarddispositionformview': '/app/code-maintenance/standarddisposition/standarddispositionformview',
    'app.codemaintenance.standarddisposition.standarddispositionlist': '/app/code-maintenance/standarddisposition/standarddispositionlist',
    'app.codemaintenance.standarddisposition.standarddispositionquery': '/app/code-maintenance/standarddisposition/standarddispositionquery',
    'app.codemaintenance.standardtext': '/app/code-maintenance/standardtext',
    'app.codemaintenance.standardtext.standardtextformview': '/app/code-maintenance/standardtext/standardtextformview',
    'app.codemaintenance.standardtext.standardtextlist': '/app/code-maintenance/standardtext/standardtextlist',
    'app.codemaintenance.standardtext.standardtextquery': '/app/code-maintenance/standardtext/standardtextquery',
    'app.codemaintenance.stockroom': '/app/code-maintenance/stockroom',
    'app.codemaintenance.stockroom.stockroomformview': '/app/code-maintenance/stockroom/stockroomformview',
    'app.codemaintenance.stockroom.stockroomlist': '/app/code-maintenance/stockroom/stockroomlist',
    'app.codemaintenance.stockroom.stockroomquery': '/app/code-maintenance/stockroom/stockroomquery',
    'app.codemaintenance.stockroomlocation': '/app/code-maintenance/stockroomlocation',
    'app.codemaintenance.stockroomlocation.stockroomlocationformview': '/app/code-maintenance/stockroomlocation/stockroomlocationformview',
    'app.codemaintenance.stockroomlocation.stockroomlocationlist': '/app/code-maintenance/stockroomlocation/stockroomlocationlist',
    'app.codemaintenance.stockroomlocation.stockroomlocationquery': '/app/code-maintenance/stockroomlocation/stockroomlocationquery',
    'app.codemaintenance.subscriptionidentifier': '/app/code-maintenance/subscriptionidentifier',
    'app.codemaintenance.subscriptionidentifier.subscriptionidentifierformview': '/app/code-maintenance/subscriptionidentifier/subscriptionidentifierformview',
    'app.codemaintenance.subscriptionidentifier.subscriptionidentifierlist': '/app/code-maintenance/subscriptionidentifier/subscriptionidentifierlist',
    'app.codemaintenance.subscriptionidentifier.subscriptionidentifierquery': '/app/code-maintenance/subscriptionidentifier/subscriptionidentifierquery',
    'app.codemaintenance.supplierstatus': '/app/code-maintenance/supplierstatus',
    'app.codemaintenance.supplierstatus.supplierstatusformview': '/app/code-maintenance/supplierstatus/supplierstatusformview',
    'app.codemaintenance.supplierstatus.supplierstatuslist': '/app/code-maintenance/supplierstatus/supplierstatuslist',
    'app.codemaintenance.supplierstatus.supplierstatusquery': '/app/code-maintenance/supplierstatus/supplierstatusquery',
    'app.codemaintenance.suppliertype': '/app/code-maintenance/suppliertype',
    'app.codemaintenance.suppliertype.suppliertypeformview': '/app/code-maintenance/suppliertype/suppliertypeformview',
    'app.codemaintenance.suppliertype.suppliertypelist': '/app/code-maintenance/suppliertype/suppliertypelist',
    'app.codemaintenance.suppliertype.suppliertypequery': '/app/code-maintenance/suppliertype/suppliertypequery',
    'app.codemaintenance.surveyapproval': '/app/code-maintenance/surveyapproval',
    'app.codemaintenance.surveyapproval.surveyapprovalformview': '/app/code-maintenance/surveyapproval/surveyapprovalformview',
    'app.codemaintenance.surveyapproval.surveyapprovallist': '/app/code-maintenance/surveyapproval/surveyapprovallist',
    'app.codemaintenance.surveyapproval.surveyapprovalquery': '/app/code-maintenance/surveyapproval/surveyapprovalquery',
    'app.codemaintenance.taskcode': '/app/code-maintenance/taskcode',
    'app.codemaintenance.taskcode.taskcodeformview': '/app/code-maintenance/taskcode/taskcodeformview',
    'app.codemaintenance.taskcode.taskcodelist': '/app/code-maintenance/taskcode/taskcodelist',
    'app.codemaintenance.taskcode.taskcodequery': '/app/code-maintenance/taskcode/taskcodequery',
    'app.codemaintenance.titleoccupation': '/app/code-maintenance/titleoccupation',
    'app.codemaintenance.titleoccupation.titleoccupationdetails': '/app/code-maintenance/titleoccupation/titleoccupationdetails',
    'app.codemaintenance.titleoccupation.titleoccupationlist': '/app/code-maintenance/titleoccupation/titleoccupationlist',
    'app.codemaintenance.titleoccupation.titleoccupationquery': '/app/code-maintenance/titleoccupation/titleoccupationquery',
    'app.codemaintenance.tmroomsetup': '/app/code-maintenance/tmroomsetup',
    'app.codemaintenance.tmroomsetup.tmroomsetupformview': '/app/code-maintenance/tmroomsetup/tmroomsetupformview',
    'app.codemaintenance.tmroomsetup.tmroomsetuplist': '/app/code-maintenance/tmroomsetup/tmroomsetuplist',
    'app.codemaintenance.tmroomsetup.tmroomsetupquery': '/app/code-maintenance/tmroomsetup/tmroomsetupquery',
    'app.codemaintenance.tmskillclassification': '/app/code-maintenance/tmskillclassification',
    'app.codemaintenance.tmskillclassification.tmskillclassificationformview': '/app/code-maintenance/tmskillclassification/tmskillclassificationformview',
    'app.codemaintenance.tmskillclassification.tmskillclassificationlist': '/app/code-maintenance/tmskillclassification/tmskillclassificationlist',
    'app.codemaintenance.tmskillclassification.tmskillclassificationquery': '/app/code-maintenance/tmskillclassification/tmskillclassificationquery',
    'app.codemaintenance.tmsurveyfollowupfreq': '/app/code-maintenance/tmsurveyfollowupfreq',
    'app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqformview': '/app/code-maintenance/tmsurveyfollowupfreq/tmsurveyfollowupfreqformview',
    'app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqlist': '/app/code-maintenance/tmsurveyfollowupfreq/tmsurveyfollowupfreqlist',
    'app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqquery': '/app/code-maintenance/tmsurveyfollowupfreq/tmsurveyfollowupfreqquery',
    'app.codemaintenance.tmtrainingmethod': '/app/code-maintenance/tmtrainingmethod',
    'app.codemaintenance.tmtrainingmethod.tmtrainingmethodformview': '/app/code-maintenance/tmtrainingmethod/tmtrainingmethodformview',
    'app.codemaintenance.tmtrainingmethod.tmtrainingmethodlist': '/app/code-maintenance/tmtrainingmethod/tmtrainingmethodlist',
    'app.codemaintenance.tmtrainingmethod.tmtrainingmethodquery': '/app/code-maintenance/tmtrainingmethod/tmtrainingmethodquery',
    'app.codemaintenance.tmtrainingtype': '/app/code-maintenance/tmtrainingtype',
    'app.codemaintenance.tmtrainingtype.tmtrainingtypeformview': '/app/code-maintenance/tmtrainingtype/tmtrainingtypeformview',
    'app.codemaintenance.tmtrainingtype.tmtrainingtypelist': '/app/code-maintenance/tmtrainingtype/tmtrainingtypelist',
    'app.codemaintenance.tmtrainingtype.tmtrainingtypequery': '/app/code-maintenance/tmtrainingtype/tmtrainingtypequery',
    'app.codemaintenance.warehouse': '/app/code-maintenance/warehouse',
    'app.codemaintenance.warehouse.warehouseformview': '/app/code-maintenance/warehouse/warehouseformview',
    'app.codemaintenance.warehouse.warehouselist': '/app/code-maintenance/warehouse/warehouselist',
    'app.codemaintenance.warehouse.warehousepartnumber': '/app/code-maintenance/warehouse/warehousepartnumber',
    'app.codemaintenance.warehouse.warehousequery': '/app/code-maintenance/warehouse/warehousequery',
    'app.codemaintenance.workcenter': '/app/code-maintenance/workcenter',
    'app.codemaintenance.workcenter.workcenterformview': '/app/code-maintenance/workcenter/workcenterformview',
    'app.codemaintenance.workcenter.workcenterlist': '/app/code-maintenance/workcenter/workcenterlist',
    'app.codemaintenance.workcenter.workcenterquery': '/app/code-maintenance/workcenter/workcenterquery',
    'app.codemaintenance.workordertype': '/app/code-maintenance/workordertype',
    'app.codemaintenance.workordertype.workordertypeformview': '/app/code-maintenance/workordertype/workordertypeformview',
    'app.codemaintenance.workordertype.workordertypelist': '/app/code-maintenance/workordertype/workordertypelist',
    'app.codemaintenance.workordertype.workordertypequery': '/app/code-maintenance/workordertype/workordertypequery',
    'app.codemaintenance.workshift': '/app/code-maintenance/workshift',
    'app.codemaintenance.workshift.workshiftformview': '/app/code-maintenance/workshift/workshiftformview',
    'app.codemaintenance.workshift.workshiftlist': '/app/code-maintenance/workshift/workshiftlist',
    'app.codemaintenance.workshift.workshiftquery': '/app/code-maintenance/workshift/workshiftquery',
    
    // APQ Administration Code Maintenance mappings (under code-maintenance parent)
    'app.codemaintenance.mdcategorycode': '/app/code-maintenance/mdcategorycode',
    'app.codemaintenance.mdcategorycode.mdcategorycodequery': '/app/code-maintenance/mdcategorycode/mdcategorycodequery',
    'app.codemaintenance.mdtaskcode': '/app/code-maintenance/taskcode',
    'app.codemaintenance.mdtaskcode.mdtaskcodequery': '/app/code-maintenance/taskcode/taskcodequery',
    
    // APQ Administration Task Plan Template (root level)
    'app.dmtaskplantemplate': '/app/dmtaskplantemplate',
    'app.dmtaskplantemplate.dmtaskplantemplatequery': '/app/dmtaskplantemplate/dmtaskplantemplatequery',
    
    // Complainthandling module
    'app.complainthandling': '/app/complaint-handling',
    'app.complainthandling.chactionhistory': '/app/complaint-handling/chactionhistory',
    'app.complainthandling.chadministration': '/app/complaint-handling/administration',
    'app.complainthandling.chapprovals': '/app/complaint-handling/chapprovals',
    'app.complainthandling.chcausecorrectiveaction': '/app/complaint-handling/chcausecorrectiveaction',
    'app.complainthandling.chclosure': '/app/complaint-handling/chclosure',
    'app.complainthandling.chevaluation': '/app/complaint-handling/chevaluation',
    'app.complainthandling.chidentification': '/app/complaint-handling/chidentification',
    'app.complainthandling.chlist': '/app/complaint-handling/chlist',
    'app.complainthandling.chproductcomplaint': '/app/complaint-handling/chproductcomplaint',
    
    // Configurationinterface module
    'app.configurationinterface': '/app/configuration-interface',
    'app.configurationinterface.agentlog': '/app/configuration-interface/agentlog',
    'app.configurationinterface.cilist': '/app/configuration-interface/list',
    'app.configurationinterface.hostmapping': '/app/configuration-interface/hostmapping',
    'app.configurationinterface.maintainence': '/app/configuration-interface/maintainence',
    'app.configurationinterface.options': '/app/configuration-interface/options',
    'app.configurationinterface.overwritesettings': '/app/configuration-interface/overwritesettings',
    'app.configurationinterface.schedule': '/app/configuration-interface/schedule',
    
    // Consumableinventory module
    'app.consumableinventory': '/app/consumableinventory',
    'app.consumableinventory.consumableinventoryformview': '/app/consumableinventory/consumableinventoryformview',
    'app.consumableinventory.consumableinventorylist': '/app/consumableinventory/consumableinventorylist',
    'app.consumableinventory.consumableinventoryquery': '/app/consumableinventory/consumableinventoryquery',
    
    // Consumableitem module
    'app.consumableitem': '/app/consumableitem',
    'app.consumableitem.consumableitemformview': '/app/consumableitem/consumableitemformview',
    'app.consumableitem.consumableitemlist': '/app/consumableitem/consumableitemlist',
    'app.consumableitem.consumableitemquery': '/app/consumableitem/consumableitemquery',
    
    // Consumabletransaction module
    'app.consumabletransaction': '/app/consumabletransaction',
    'app.consumabletransaction.intransaction': '/app/consumabletransaction/intransaction',
    'app.consumabletransaction.outtransaction': '/app/consumabletransaction/outtransaction',
    
    // Contracttolocationrelation module
    'app.contracttolocationrelation': '/app/contracttolocationrelation',
    'app.contracttolocationrelation.contracttolocationrelationlist': '/app/contracttolocationrelation/contracttolocationrelationlist',
    'app.contracttolocationrelation.contracttolocationrelationlocationcode': '/app/contracttolocationrelation/contracttolocationrelationlocationcode',
    'app.contracttolocationrelation.contracttolocationrelationquery': '/app/contracttolocationrelation/contracttolocationrelationquery',
    
    // Contracttoprogramrelation module
    'app.contracttoprogramrelation': '/app/contracttoprogramrelation',
    'app.contracttoprogramrelation.contracttoprogramrelationlist': '/app/contracttoprogramrelation/contracttoprogramrelationlist',
    'app.contracttoprogramrelation.contracttoprogramrelationprogramcode': '/app/contracttoprogramrelation/contracttoprogramrelationprogramcode',
    'app.contracttoprogramrelation.contracttoprogramrelationquery': '/app/contracttoprogramrelation/contracttoprogramrelationquery',
    // Core application states
    'app': '/app',
    'error': '/error',
    
    // Correctiveaction module
    'app.correctiveaction': '/app/corrective-action',
    'app.correctiveaction.caactionhistory': '/app/corrective-action/action-history',
    'app.correctiveaction.caadministration': '/app/corrective-action/administration',
    'app.correctiveaction.caapprovals': '/app/corrective-action/approvals',
    'app.correctiveaction.cacausecorrectiveaction': '/app/corrective-action/cause-corrective-action',
    'app.correctiveaction.caclosure': '/app/corrective-action/closure',
    'app.correctiveaction.cadiscrepancy': '/app/corrective-action/discrepancy',
    'app.correctiveaction.cafollowup': '/app/corrective-action/follow-up',
    'app.correctiveaction.caidentification': '/app/corrective-action/identification',
    'app.correctiveaction.calist': '/app/corrective-action/list',
    'app.correctiveaction.cataskplan': '/app/corrective-action/task-plan',
    
    // Dashboard module
    'app.dashboard': '/app/dashboard',
    
    // DashboardchartWizard module
    'app.dashboardchartWizard': '/app/dashboardchart-wizard',
    
    // DashboarddataManager module
    'app.dashboarddataManager': '/app/dashboarddata-manager',
    
    // Datasegmentexport module
    'app.datasegmentexport': '/app/data-segment-export',
    'app.datasegmentexport.datasegmentexportlist': '/app/data-segment-export/datasegmentexportlist',
    'app.datasegmentexport.dselist': '/app/data-segment-export/list',
    
    // Dayofweek module
    'app.dayofweek': '/app/dayofweek',
    
    // Defectlocationtodefectrelation module
    'app.defectlocationtodefectrelation': '/app/defectlocationtodefectrelation',
    'app.defectlocationtodefectrelation.defectlocationtodefectrelationdefectcode': '/app/defectlocationtodefectrelation/defectlocationtodefectrelationdefectcode',
    'app.defectlocationtodefectrelation.defectlocationtodefectrelationlist': '/app/defectlocationtodefectrelation/defectlocationtodefectrelationlist',
    'app.defectlocationtodefectrelation.defectlocationtodefectrelationquery': '/app/defectlocationtodefectrelation/defectlocationtodefectrelationquery',
    
    // Defecttofactoryrelation module
    'app.defecttofactoryrelation': '/app/defecttofactoryrelation',
    'app.defecttofactoryrelation.defecttofactoryrelationfactorycode': '/app/defecttofactoryrelation/defecttofactoryrelationfactorycode',
    'app.defecttofactoryrelation.defecttofactoryrelationlist': '/app/defecttofactoryrelation/defecttofactoryrelationlist',
    'app.defecttofactoryrelation.defecttofactoryrelationquery': '/app/defecttofactoryrelation/defecttofactoryrelationquery',
    
    // Dmnotificationtemplate module
    'app.dmnotificationtemplate': '/app/dmnotificationtemplate',
    
    // Documentmanagement module
    'app.documentmanagement': '/app/document-management',
    'app.documentmanagement.dmnotificationtemplate': '/app/document-management/notification-template',
    'app.documentmanagement.dmprocess': '/app/document-management/process',
    'app.documentmanagement.dmprocess.dmactionhistory': '/app/document-management/dmprocess/dmactionhistory',
    'app.documentmanagement.dmprocess.dmapprovals': '/app/document-management/dmprocess/dmapprovals',
    'app.documentmanagement.dmprocess.dmevaluation': '/app/document-management/dmprocess/dmevaluation',
    'app.documentmanagement.dmprocess.dmevaluation.dmassociatedchilddocument': '/app/document-management/dmprocess/dmevaluation/dmassociatedchilddocument',
    'app.documentmanagement.dmprocess.dmevaluation.dmassociatedcustomers': '/app/document-management/dmprocess/dmevaluation/dmassociatedcustomers',
    'app.documentmanagement.dmprocess.dmevaluation.dmassociatedpartnumbers': '/app/document-management/dmprocess/dmevaluation/dmassociatedpartnumbers',
    'app.documentmanagement.dmprocess.dmevaluation.dmassociatedsuppliers': '/app/document-management/dmprocess/dmevaluation/dmassociatedsuppliers',
    'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument': '/app/document-management/dmprocess/dmevaluation/dmparentdocument',
    'app.documentmanagement.dmprocess.dmevaluation.dmsecondarydocument': '/app/document-management/dmprocess/dmevaluation/dmsecondarydocument',
    'app.documentmanagement.dmprocess.dmlist': '/app/document-management/process/list',
    'app.documentmanagement.dmprocess.dmrelease': '/app/document-management/dmprocess/dmrelease',
    'app.documentmanagement.dmprocess.dmreleaseddocument': '/app/document-management/dmprocess/dmreleaseddocument',
    'app.documentmanagement.dmprocess.dmtaskplan': '/app/document-management/dmprocess/dmtaskplan',
    'app.documentmanagement.dmprocess.dmwhereused': '/app/document-management/dmprocess/dmwhereused',
    'app.documentmanagement.sessionvariables': '/app/document-management/session-variables',
    
    // Documentviewer module
    'app.documentviewer': '/app/document-viewer',
    'app.documentviewer.documentviewerlist': '/app/document-viewer/documentviewerlist',
    'app.documentviewer.documentviewerquery': '/app/document-viewer/documentviewerquery',
    'app.documentviewer.dvquery': '/app/document-viewer/query',
    
    // Exportlicense module
    'app.exportlicense': '/app/exportlicense',
    'app.exportlicense.exportlicensecountrycoderel': '/app/exportlicense/exportlicensecountrycoderel',
    'app.exportlicense.exportlicenseformview': '/app/exportlicense/exportlicenseformview',
    'app.exportlicense.exportlicenselist': '/app/exportlicense/exportlicenselist',
    'app.exportlicense.exportlicenseloginidrel': '/app/exportlicense/exportlicenseloginidrel',
    'app.exportlicense.exportlicensepartnumberrel': '/app/exportlicense/exportlicensepartnumberrel',
    'app.exportlicense.exportlicensequery': '/app/exportlicense/exportlicensequery',
    
    // Factorytodefectrelation module
    'app.factorytodefectrelation': '/app/factorytodefectrelation',
    'app.factorytodefectrelation.factorytodefectrelationdefectcode': '/app/factorytodefectrelation/factorytodefectrelationdefectcode',
    'app.factorytodefectrelation.factorytodefectrelationlist': '/app/factorytodefectrelation/factorytodefectrelationlist',
    'app.factorytodefectrelation.factorytodefectrelationquery': '/app/factorytodefectrelation/factorytodefectrelationquery',
    
    // Factorytodispositionrelation module
    'app.factorytodispositionrelation': '/app/factorytodispositionrelation',
    'app.factorytodispositionrelation.factorytodispositionrelationlist': '/app/factorytodispositionrelation/factorytodispositionrelationlist',
    'app.factorytodispositionrelation.factorytodispositionrelationquery': '/app/factorytodispositionrelation/factorytodispositionrelationquery',
    'app.factorytodispositionrelation.factorytodispositionrelationresult': '/app/factorytodispositionrelation/factorytodispositionrelationresult',
    
    // Factorytooperationrelation module
    'app.factorytooperationrelation': '/app/factorytooperationrelation',
    'app.factorytooperationrelation.factorytooperationrelationlist': '/app/factorytooperationrelation/factorytooperationrelationlist',
    'app.factorytooperationrelation.factorytooperationrelationoperationcode': '/app/factorytooperationrelation/factorytooperationrelationoperationcode',
    'app.factorytooperationrelation.factorytooperationrelationquery': '/app/factorytooperationrelation/factorytooperationrelationquery',
    
    // Fai module
    'app.fai': '/app/fai',
    'app.fai.faiinspect': '/app/fai/faiinspect',
    'app.fai.failist': '/app/fai/list',
    'app.fai.faiquery': '/app/fai/faiquery',
    
    // Failuremodeeffects module
    'app.failuremodeeffects': '/app/failure-mode-effects',
    'app.failuremodeeffects.fmeactionhistory': '/app/failure-mode-effects/fmeactionhistory',
    'app.failuremodeeffects.fmeapprovals': '/app/failure-mode-effects/fmeapprovals',
    'app.failuremodeeffects.fmeclosure': '/app/failure-mode-effects/fmeclosure',
    'app.failuremodeeffects.fmeidentification': '/app/failure-mode-effects/fmeidentification',
    'app.failuremodeeffects.fmelist': '/app/failure-mode-effects/list',
    'app.failuremodeeffects.fmeprocessing': '/app/failure-mode-effects/fmeprocessing',
    'app.failuremodeeffects.fmetaskplan': '/app/failure-mode-effects/fmetaskplan',
    
    // Firstpassyield module
    'app.firstpassyield': '/app/firstpassyield',
    
    // Fmenotificationtemplate module
    'app.fmenotificationtemplate': '/app/fmenotificationtemplate',
    
    // Fmeprocessreporttype module
    'app.fmeprocessreporttype': '/app/fmeprocessreporttype',
    'app.fmeprocessreporttype.fmeprocessreporttypebodyandclosing': '/app/fmeprocessreporttype/fmeprocessreporttypebodyandclosing',
    'app.fmeprocessreporttype.fmeprocessreporttypegeneral': '/app/fmeprocessreporttype/fmeprocessreporttypegeneral',
    'app.fmeprocessreporttype.fmeprocessreporttypeintroduction': '/app/fmeprocessreporttype/fmeprocessreporttypeintroduction',
    'app.fmeprocessreporttype.fmeprocessreporttypelist': '/app/fmeprocessreporttype/fmeprocessreporttypelist',
    
    // Fmereports module
    'app.fmereports': '/app/fmereports',
    'app.fmereports.fmetrackingreport': '/app/fmereports/fmetrackingreport',
    
    // Fmetype module
    'app.fmetype': '/app/fmetype',
    'app.fmetype.fmetypeactivation': '/app/fmetype/fmetypeactivation',
    'app.fmetype.fmetypecomments': '/app/fmetype/fmetypecomments',
    'app.fmetype.fmetypeintegration': '/app/fmetype/fmetypeintegration',
    'app.fmetype.fmetypelist': '/app/fmetype/fmetypelist',
    'app.fmetype.fmetypenotifications': '/app/fmetype/fmetypenotifications',
    'app.fmetype.fmetypenotifications.fmenotification': '/app/fmetype/fmetypenotifications/fmenotification',
    'app.fmetype.fmetypenotifications.fmetypeescalation': '/app/fmetype/fmetypenotifications/fmetypeescalation',
    'app.fmetype.fmetyperelations': '/app/fmetype/fmetyperelations',
    'app.fmetype.fmetyperelations.fmetyperelapprovalgroup': '/app/fmetype/fmetyperelations/fmetyperelapprovalgroup',
    'app.fmetype.fmetyperelations.fmetyperelcatype': '/app/fmetype/fmetyperelations/fmetyperelcatype',
    'app.fmetype.fmetyperelations.fmetyperelprocessreport': '/app/fmetype/fmetyperelations/fmetyperelprocessreport',
    'app.fmetype.fmetypeuiconfig': '/app/fmetype/fmetypeuiconfig',
    'app.fmetype.fmetypeuiconfig.fmeclosure': '/app/fmetype/fmetypeuiconfig/fmeclosure',
    'app.fmetype.fmetypeuiconfig.fmeidentification': '/app/fmetype/fmetypeuiconfig/fmeidentification',
    'app.fmetype.fmetypeuiconfig.fmeprocessing': '/app/fmetype/fmetypeuiconfig/fmeprocessing',
    'app.fmetype.fmetypevalidation': '/app/fmetype/fmetypevalidation',
    'app.fmetype.fmetypevoidrevisionreassignment': '/app/fmetype/fmetypevoidrevisionreassignment',
    
    // Gagerr module
    'app.gagerr': '/app/gagerr',
    'app.gagerr.gagerranalysis': '/app/gagerr/gagerranalysis',
    'app.gagerr.gagerranalysis.gagerrappraiser': '/app/gagerr/gagerranalysis/gagerrappraiser',
    'app.gagerr.gagerranalysis.gagerrsummary': '/app/gagerr/gagerranalysis/gagerrsummary',
    'app.gagerr.gagerrlist': '/app/gagerr/gagerrlist',
    'app.gagerr.gagerrquery': '/app/gagerr/gagerrquery',
    
    // Gagetool module
    'app.gagetool': '/app/gage-tool',
    'app.gagetool.gtlist': '/app/gage-tool/list',
    
    // Gtcheckintransaction module
    'app.gtcheckintransaction': '/app/gtcheckintransaction',
    'app.gtcheckintransaction.transactionintransferin': '/app/gtcheckintransaction/transactionintransferin',
    'app.gtcheckintransaction.transferinbyemployee': '/app/gtcheckintransaction/transferinbyemployee',
    'app.gtcheckintransaction.transferinfromcustomer': '/app/gtcheckintransaction/transferinfromcustomer',
    'app.gtcheckintransaction.transferinfromsupplier': '/app/gtcheckintransaction/transferinfromsupplier',
    
    // Gtcheckouttransaction module
    'app.gtcheckouttransaction': '/app/gtcheckouttransaction',
    'app.gtcheckouttransaction.outbyemployee': '/app/gtcheckouttransaction/outbyemployee',
    'app.gtcheckouttransaction.outtocustomer': '/app/gtcheckouttransaction/outtocustomer',
    'app.gtcheckouttransaction.outtosupplier': '/app/gtcheckouttransaction/outtosupplier',
    'app.gtcheckouttransaction.outtotransfer': '/app/gtcheckouttransaction/outtotransfer',
    
    // Gtnotificationtemplate module
    'app.gtnotificationtemplate': '/app/gtnotificationtemplate',
    
    // Gtprocess module
    'app.gtprocess': '/app/gt-process',
    'app.gtprocess.gtprocesscaliresults': '/app/gt-process/gtprocesscaliresults',
    'app.gtprocess.gtprocessident': '/app/gt-process/gtprocessident',
    'app.gtprocess.gtprocesslist': '/app/gt-process/list',
    'app.gtprocess.gtprocesspmresult': '/app/gt-process/gtprocesspmresult',
    'app.gtprocess.gtprocesspmresults': '/app/gt-process/gtprocesspmresults',
    'app.gtprocess.gtprocesstoolcriteria': '/app/gt-process/gtprocesstoolcriteria',
    
    // Imsetup module
    'app.imsetup': '/app/imsetup',
    'app.imsetup.activation': '/app/imsetup/activation',
    'app.imsetup.comments': '/app/imsetup/comments',
    'app.imsetup.revisionhistory': '/app/imsetup/revisionhistory',
    'app.imsetup.validation': '/app/imsetup/validation',
    
    // Internalcustserialnumrel module
    'app.internalcustserialnumrel': '/app/internalcustserialnumrel',
    'app.internalcustserialnumrel.internalcustserialnumrelformview': '/app/internalcustserialnumrel/internalcustserialnumrelformview',
    'app.internalcustserialnumrel.internalcustserialnumrellist': '/app/internalcustserialnumrel/internalcustserialnumrellist',
    'app.internalcustserialnumrel.internalcustserialnumrelquery': '/app/internalcustserialnumrel/internalcustserialnumrelquery',
    
    // Inventorymaster module
    'app.inventorymaster': '/app/inventory-master',
    'app.inventorymaster.inventory': '/app/inventory-master/inventory',
    'app.inventorymaster.inventorymasterlist': '/app/inventory-master/list',
    
    // Ipcommoditytocommonrelation module
    'app.ipcommoditytocommonrelation': '/app/ip-commodity-common-relation',
    'app.ipcommoditytocommonrelation.commoditytocommoncriteria': '/app/ip-commodity-common-relation/commoditytocommoncriteria',
    'app.ipcommoditytocommonrelation.commoditytocommonlist': '/app/ip-commodity-common-relation/commoditytocommonlist',
    'app.ipcommoditytocommonrelation.commoditytocommonquery': '/app/ip-commodity-common-relation/commoditytocommonquery',
    'app.ipcommoditytocommonrelation.ipccrlist': '/app/ip-commodity-common-relation/list',
    
    // Ipdefaultcriteria module
    'app.ipdefaultcriteria': '/app/ipdefaultcriteria',
    
    // Ipfai module
    'app.ipfai': '/app/ipfai',
    
    // Ipglobalparams module
    'app.ipglobalparams': '/app/ipglobalparams',
    'app.ipglobalparams.ipglobalparamsactivation': '/app/ipglobalparams/ipglobalparamsactivation',
    'app.ipglobalparams.ipglobalparamsautosampling': '/app/ipglobalparams/ipglobalparamsautosampling',
    'app.ipglobalparams.ipglobalparamscomments': '/app/ipglobalparams/ipglobalparamscomments',
    'app.ipglobalparams.ipglobalparamscriteria': '/app/ipglobalparams/ipglobalparamscriteria',
    'app.ipglobalparams.ipglobalparamsdefault': '/app/ipglobalparams/ipglobalparamsdefault',
    'app.ipglobalparams.ipglobalparamshistory': '/app/ipglobalparams/ipglobalparamshistory',
    'app.ipglobalparams.ipglobalparamsvalidation': '/app/ipglobalparams/ipglobalparamsvalidation',
    
    // Ipinspect module
    'app.ipinspect': '/app/ip-inspection',
    'app.ipinspect.ipinspectcreateui': '/app/ip-inspection/ipinspectcreateui',
    'app.ipinspect.ipinspectident': '/app/ip-inspection/ipinspectident',
    'app.ipinspect.ipinspectinspect': '/app/ip-inspection/ipinspectinspect',
    'app.ipinspect.ipinspectlist': '/app/ip-inspection/list',
    'app.ipinspect.ipinspectresult': '/app/ip-inspection/ipinspectresult',
    'app.ipinspect.iptypelist': '/app/ip-inspection/iptypelist',
    
    // Ipinspectadministration module
    'app.ipinspectadministration': '/app/ip-inspection-administration',
    'app.ipinspectadministration.ipglobalparams': '/app/ip-inspection-administration/global-params',
    'app.ipinspectadministration.ipmain': '/app/ip-inspection-administration/main',
    'app.ipinspectadministration.ipskiplot': '/app/ip-inspection-administration/skip-lot',
    
    // Iplotcertificationletter module
    'app.iplotcertificationletter': '/app/iplotcertificationletter',
    
    // Ipmain module
    'app.ipmain': '/app/ipmain',
    'app.ipmain.ipmainident': '/app/ipmain/ipmainident',
    'app.ipmain.ipmainlist': '/app/ipmain/ipmainlist',
    'app.ipmain.ipmainserial': '/app/ipmain/ipmainserial',
    
    // Ipmasterrelation module
    'app.ipmasterrelation': '/app/ipmasterrelation',
    'app.ipmasterrelation.ipmasterrelationlist': '/app/ipmasterrelation/ipmasterrelationlist',
    'app.ipmasterrelation.ipmasterrelationquery': '/app/ipmasterrelation/ipmasterrelationquery',
    'app.ipmasterrelation.ipmasterrelationsampling': '/app/ipmasterrelation/ipmasterrelationsampling',
    
    // Ipskiplot module
    'app.ipskiplot': '/app/ipskiplot',
    'app.ipskiplot.ipskiplotformview': '/app/ipskiplot/ipskiplotformview',
    'app.ipskiplot.ipskiplotlist': '/app/ipskiplot/ipskiplotlist',
    'app.ipskiplot.ipskiplotquery': '/app/ipskiplot/ipskiplotquery',
    
    // Iptypeparams module
    'app.iptypeparams': '/app/iptypeparams',
    'app.iptypeparams.iptypeparamsactivation': '/app/iptypeparams/iptypeparamsactivation',
    'app.iptypeparams.iptypeparamscodeusage': '/app/iptypeparams/iptypeparamscodeusage',
    'app.iptypeparams.iptypeparamscomments': '/app/iptypeparams/iptypeparamscomments',
    'app.iptypeparams.iptypeparamscriteria': '/app/iptypeparams/iptypeparamscriteria',
    'app.iptypeparams.iptypeparamsdefault': '/app/iptypeparams/iptypeparamsdefault',
    'app.iptypeparams.iptypeparamsintegration': '/app/iptypeparams/iptypeparamsintegration',
    'app.iptypeparams.iptypeparamslist': '/app/iptypeparams/iptypeparamslist',
    'app.iptypeparams.iptypeparamsreportsetup': '/app/iptypeparams/iptypeparamsreportsetup',
    'app.iptypeparams.iptypeparamsuiconfig': '/app/iptypeparams/iptypeparamsuiconfig',
    'app.iptypeparams.iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate': '/app/iptypeparams/iptypeparamsuiconfig/ipinspectcreateuiuiconfigcreate',
    'app.iptypeparams.iptypeparamsuiconfig.ipinspectidentuiconfigidentification': '/app/iptypeparams/iptypeparamsuiconfig/ipinspectidentuiconfigidentification',
    'app.iptypeparams.iptypeparamsvalidation': '/app/iptypeparams/iptypeparamsvalidation',
    
    // Issuedtoupdate module
    'app.issuedtoupdate': '/app/issuedtoupdate',
    
    // Locationtofactoryrelation module
    'app.locationtofactoryrelation': '/app/locationtofactoryrelation',
    'app.locationtofactoryrelation.locationtofactoryrelationlist': '/app/locationtofactoryrelation/locationtofactoryrelationlist',
    'app.locationtofactoryrelation.locationtofactoryrelationquery': '/app/locationtofactoryrelation/locationtofactoryrelationquery',
    'app.locationtofactoryrelation.locationtofactoryrelationresult': '/app/locationtofactoryrelation/locationtofactoryrelationresult',
    
    // LocationtoworkCenterrelation module
    'app.locationtoworkCenterrelation': '/app/locationtowork-centerrelation',
    'app.locationtoworkCenterrelation.locationtoworkCenterrelationlist': '/app/locationtowork-centerrelation/locationtowork-centerrelationlist',
    'app.locationtoworkCenterrelation.locationtoworkCenterrelationquery': '/app/locationtowork-centerrelation/locationtowork-centerrelationquery',
    'app.locationtoworkCenterrelation.locationtoworkCenterrelationresult': '/app/locationtowork-centerrelation/locationtowork-centerrelationresult',
    
    // Logevents module
    'app.logevents': '/app/log-events',
    'app.logevents.logeventslist': '/app/log-events/list',
    'app.logevents.logeventslogevent': '/app/log-events/logeventslogevent',
    'app.logevents.logeventsquery': '/app/log-events/logeventsquery',
    'app.logevents.logeventsviewevent': '/app/log-events/logeventsviewevent',
    
    // Logged In Users module
    'app.loggedinusers': '/app/access-control/loggedinusers',
    'app.loggedinusers.loggedinuserslist': '/app/access-control/loggedinusers/loggedinuserslist',
    'app.loggedinusers.loggedinuserschart': '/app/access-control/loggedinusers/loggedinuserschart',

    // Massdocreassignment module
    'app.massdocreassignment': '/app/access-control/massdocreassignment',
    'app.massdocreassignment.massdocreassignmentformview': '/app/access-control/massdocreassignment/massdocreassignmentformview',
    'app.massdocreassignment.massdocreassignmentlist': '/app/access-control/massdocreassignment/massdocreassignmentlist',
    'app.massdocreassignment.massdocreassignmentquery': '/app/access-control/massdocreassignment/massdocreassignmentquery',
    
    // Masterdata module
    'app.masterdata': '/app/master-data',
    'app.masterdata.mdlist': '/app/master-data/list',
    'app.masterdata.mdmanufacturingplan': '/app/master-data/mdmanufacturingplan',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanapproval': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanapproval',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanformview',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanlist',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanoperationcode',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeapprovals': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodeapprovals',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedatacapture': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedatacapture',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedefectcoderelation': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedefectcoderelation',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedetails',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodequery',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeskilllevelrelation': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodeskilllevelrelation',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanrouting',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingapprovals': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingapprovals',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingopstep': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingopstep',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingroute': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingroute',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanspecificinstructions',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionapprovals': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionapprovals',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructiondetails',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionquery': '/app/master-data/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionquery',
    'app.masterdata.mdrouting': '/app/master-data/mdrouting',
    'app.masterdata.mdrouting.mdroutinglist': '/app/master-data/mdrouting/mdroutinglist',
    'app.masterdata.mdrouting.mdroutingopstep': '/app/master-data/mdrouting/mdroutingopstep',
    'app.masterdata.mdrouting.mdroutingquery': '/app/master-data/mdrouting/mdroutingquery',
    'app.masterdata.mdrouting.mdroutingroute': '/app/master-data/mdrouting/mdroutingroute',
    'app.masterdata.mdworkorder': '/app/master-data/mdworkorder',
    'app.masterdata.mdworkorder.mdworkorderapprovals': '/app/master-data/mdworkorder/mdworkorderapprovals',
    'app.masterdata.mdworkorder.wobom': '/app/master-data/mdworkorder/wobom',
    'app.masterdata.mdworkorder.wolist': '/app/master-data/mdworkorder/wolist',
    'app.masterdata.mdworkorder.wonotes': '/app/master-data/mdworkorder/wonotes',
    'app.masterdata.mdworkorder.woopsteprel': '/app/master-data/mdworkorder/woopsteprel',
    'app.masterdata.mdworkorder.wopicklist': '/app/master-data/mdworkorder/wopicklist',
    'app.masterdata.mdworkorder.wopriority': '/app/master-data/mdworkorder/wopriority',
    'app.masterdata.mdworkorder.woquery': '/app/master-data/mdworkorder/woquery',
    'app.masterdata.mdworkorder.workorder': '/app/master-data/mdworkorder/workorder',
    'app.masterdata.mdworkorder.woserialnumbers': '/app/master-data/mdworkorder/woserialnumbers',
    'app.masterdata.planningtype': '/app/master-data/planningtype',
    'app.masterdata.planningtype.planningtypeformview': '/app/master-data/planningtype/planningtypeformview',
    'app.masterdata.planningtype.planningtypelist': '/app/master-data/planningtype/planningtypelist',
    'app.masterdata.planningtype.planningtypequery': '/app/master-data/planningtype/planningtypequery',
    'app.masterdata.projecttoplanapprovalrelation': '/app/master-data/projecttoplanapprovalrelation',
    'app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationformview': '/app/master-data/projecttoplanapprovalrelation/projecttoplanapprovalrelationformview',
    'app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationlist': '/app/master-data/projecttoplanapprovalrelation/projecttoplanapprovalrelationlist',
    'app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationquery': '/app/master-data/projecttoplanapprovalrelation/projecttoplanapprovalrelationquery',
    
    // Materialallocation module
    'app.materialallocation': '/app/materialallocation',
    
    // Mdriskassessmentlevel module
    'app.mdriskassessmentlevel': '/app/mdriskassessmentlevel',
    'app.mdriskassessmentlevel.mdriskassessmentlevelformview': '/app/mdriskassessmentlevel/mdriskassessmentlevelformview',
    'app.mdriskassessmentlevel.mdriskassessmentlevellist': '/app/mdriskassessmentlevel/mdriskassessmentlevellist',
    'app.mdriskassessmentlevel.mdriskassessmentlevelquery': '/app/mdriskassessmentlevel/mdriskassessmentlevelquery',
    
    // Motd module
    'app.motd': '/app/access-control/motd',
    'app.motd.motddetail': '/app/access-control/motd/motddetail',
    'app.motd.motdlist': '/app/access-control/motd/motdlist',
    'app.motd.motdquery': '/app/access-control/motd/motdquery',
    
    // Ncescalation module
    'app.ncescalation': '/app/ncescalation',
    'app.ncescalation.ncescalationformview': '/app/ncescalation/ncescalationformview',
    'app.ncescalation.ncescalationlist': '/app/ncescalation/ncescalationlist',
    'app.ncescalation.ncescalationquery': '/app/ncescalation/ncescalationquery',
    
    // Ncnotificationtemplate module
    'app.ncnotificationtemplate': '/app/ncnotificationtemplate',
    
    // Ncprocessreporttype module
    'app.ncprocessreporttype': '/app/ncprocessreporttype',
    'app.ncprocessreporttype.ncprocessreporttypebodyandclosing': '/app/ncprocessreporttype/ncprocessreporttypebodyandclosing',
    'app.ncprocessreporttype.ncprocessreporttypegeneral': '/app/ncprocessreporttype/ncprocessreporttypegeneral',
    'app.ncprocessreporttype.ncprocessreporttypeintroduction': '/app/ncprocessreporttype/ncprocessreporttypeintroduction',
    'app.ncprocessreporttype.ncprocessreporttypelist': '/app/ncprocessreporttype/ncprocessreporttypelist',
    
    // Ncreports module
    'app.ncreports': '/app/ncreports',
    'app.ncreports.ncdailyactivitylog': '/app/ncreports/ncdailyactivitylog',
    'app.ncreports.ncnctocarelation': '/app/ncreports/ncnctocarelation',
    'app.ncreports.ncnctochrelation': '/app/ncreports/ncnctochrelation',
    'app.ncreports.ncreportsaging': '/app/ncreports/ncreportsaging',
    'app.ncreports.ncreportshistory': '/app/ncreports/ncreportshistory',
    'app.ncreports.ncreportslisting': '/app/ncreports/ncreportslisting',
    'app.ncreports.ncreportspareto': '/app/ncreports/ncreportspareto',
    'app.ncreports.ncworkorderspecificrouter': '/app/ncreports/ncworkorderspecificrouter',
    
    // Nctaskplantemplate module
    'app.nctaskplantemplate': '/app/nctaskplantemplate',
    'app.nctaskplantemplate.nctaskplantemplateformview': '/app/nctaskplantemplate/nctaskplantemplateformview',
    'app.nctaskplantemplate.nctaskplantemplatelist': '/app/nctaskplantemplate/nctaskplantemplatelist',
    'app.nctaskplantemplate.nctaskplantemplatequery': '/app/nctaskplantemplate/nctaskplantemplatequery',
    
    // Nctypesetup module
    'app.nctypesetup': '/app/nctypesetup',
    'app.nctypesetup.nctypesetupactivation': '/app/nctypesetup/nctypesetupactivation',
    'app.nctypesetup.nctypesetupactivation.autoassign': '/app/nctypesetup/nctypesetupactivation/autoassign',
    'app.nctypesetup.nctypesetupactivation.general': '/app/nctypesetup/nctypesetupactivation/general',
    'app.nctypesetup.nctypesetupapprovalgroup': '/app/nctypesetup/nctypesetupapprovalgroup',
    'app.nctypesetup.nctypesetupcatyperelation': '/app/nctypesetup/nctypesetupcatyperelation',
    'app.nctypesetup.nctypesetupcausecoderelation': '/app/nctypesetup/nctypesetupcausecoderelation',
    'app.nctypesetup.nctypesetupcodeusage': '/app/nctypesetup/nctypesetupcodeusage',
    'app.nctypesetup.nctypesetupcodeusage.force': '/app/nctypesetup/nctypesetupcodeusage/force',
    'app.nctypesetup.nctypesetupcodeusage.general': '/app/nctypesetup/nctypesetupcodeusage/general',
    'app.nctypesetup.nctypesetupcomments': '/app/nctypesetup/nctypesetupcomments',
    'app.nctypesetup.nctypesetupdefectcoderelation': '/app/nctypesetup/nctypesetupdefectcoderelation',
    'app.nctypesetup.nctypesetupdispcoderelation': '/app/nctypesetup/nctypesetupdispcoderelation',
    'app.nctypesetup.nctypesetuphistory': '/app/nctypesetup/nctypesetuphistory',
    'app.nctypesetup.nctypesetupintegration': '/app/nctypesetup/nctypesetupintegration',
    'app.nctypesetup.nctypesetupintegration.module': '/app/nctypesetup/nctypesetupintegration/module',
    'app.nctypesetup.nctypesetupintegration.type': '/app/nctypesetup/nctypesetupintegration/type',
    'app.nctypesetup.nctypesetupnctypelist': '/app/nctypesetup/nctypesetupnctypelist',
    'app.nctypesetup.nctypesetupnotifications': '/app/nctypesetup/nctypesetupnotifications',
    'app.nctypesetup.nctypesetupnotifications.escalation': '/app/nctypesetup/nctypesetupnotifications/escalation',
    'app.nctypesetup.nctypesetupnotifications.notification': '/app/nctypesetup/nctypesetupnotifications/notification',
    'app.nctypesetup.nctypesetuppopup': '/app/nctypesetup/nctypesetuppopup',
    'app.nctypesetup.nctypesetupprocessreporttyperelation': '/app/nctypesetup/nctypesetupprocessreporttyperelation',
    'app.nctypesetup.nctypesetuptaskplantemplate': '/app/nctypesetup/nctypesetuptaskplantemplate',
    'app.nctypesetup.nctypesetupuiconfig': '/app/nctypesetup/nctypesetupuiconfig',
    'app.nctypesetup.nctypesetupuiconfig.causecorrectiveaction': '/app/nctypesetup/nctypesetupuiconfig/causecorrectiveaction',
    'app.nctypesetup.nctypesetupuiconfig.closure': '/app/nctypesetup/nctypesetupuiconfig/closure',
    'app.nctypesetup.nctypesetupuiconfig.discrepancy': '/app/nctypesetup/nctypesetupuiconfig/discrepancy',
    'app.nctypesetup.nctypesetupuiconfig.disposition': '/app/nctypesetup/nctypesetupuiconfig/disposition',
    'app.nctypesetup.nctypesetupuiconfig.identification': '/app/nctypesetup/nctypesetupuiconfig/identification',
    'app.nctypesetup.nctypesetupvalidation': '/app/nctypesetup/nctypesetupvalidation',
    'app.nctypesetup.nctypesetupvoidrevreassign': '/app/nctypesetup/nctypesetupvoidrevreassign',
    
    // Ncvoid module
    'app.ncvoid': '/app/nc-void',
    'app.ncvoid.ncvoidform': '/app/nc-void/ncvoidform',
    'app.ncvoid.ncvoidlist': '/app/nc-void/list',
    'app.ncvoid.ncvoidquery': '/app/nc-void/ncvoidquery',
    
    // Nonconformance module
    'app.nonconformance': '/app/nonconformance',
    'app.nonconformance.ncactionhistory': '/app/nonconformance/action-history',
    'app.nonconformance.ncadministration': '/app/nonconformance/administration',
    'app.nonconformance.ncapprovals': '/app/nonconformance/approvals',
    'app.nonconformance.nccausecorrectiveaction': '/app/nonconformance/cause-corrective-action',
    'app.nonconformance.ncclosure': '/app/nonconformance/closure',
    'app.nonconformance.ncdiscrepancy': '/app/nonconformance/discrepancy',
    'app.nonconformance.ncdisposition': '/app/nonconformance/disposition',
    'app.nonconformance.ncidentification': '/app/nonconformance/identification',
    'app.nonconformance.nclist': '/app/nonconformance/list',
    'app.nonconformance.nctaskplan': '/app/nonconformance/task-plan',
    
    // Operationtocommonrelation module
    'app.operationtocommonrelation': '/app/operation-common-relation',
    'app.operationtocommonrelation.ocrlist': '/app/operation-common-relation/list',
    'app.operationtocommonrelation.operationtocommoncriteria': '/app/operation-common-relation/operationtocommoncriteria',
    'app.operationtocommonrelation.operationtocommonlist': '/app/operation-common-relation/operationtocommonlist',
    'app.operationtocommonrelation.operationtocommonquery': '/app/operation-common-relation/operationtocommonquery',
    
    // Partgrouptocommonrelation module
    'app.partgrouptocommonrelation': '/app/part-group-common-relation',
    'app.partgrouptocommonrelation.partgrouptocommoncriteria': '/app/part-group-common-relation/partgrouptocommoncriteria',
    'app.partgrouptocommonrelation.partgrouptocommonlist': '/app/part-group-common-relation/partgrouptocommonlist',
    'app.partgrouptocommonrelation.partgrouptocommonquery': '/app/part-group-common-relation/partgrouptocommonquery',
    'app.partgrouptocommonrelation.pcrlist': '/app/part-group-common-relation/list',
    
    // Planningapprovaltype module
    'app.planningapprovaltype': '/app/planningapprovaltype',
    'app.planningapprovaltype.planningapprovaltypeformview': '/app/planningapprovaltype/planningapprovaltypeformview',
    'app.planningapprovaltype.planningapprovaltypelist': '/app/planningapprovaltype/planningapprovaltypelist',
    'app.planningapprovaltype.planningapprovaltypequery': '/app/planningapprovaltype/planningapprovaltypequery',
    
    // Processmonthlyresults module
    'app.processmonthlyresults': '/app/process-monthly-results',
    'app.processmonthlyresults.onemonth': '/app/process-monthly-results/onemonth',
    'app.processmonthlyresults.pmrcorrectiveaction': '/app/process-monthly-results/pmrcorrectiveaction',
    'app.processmonthlyresults.pmrlist': '/app/process-monthly-results/list',
    'app.processmonthlyresults.pmrnonconformance': '/app/process-monthly-results/pmrnonconformance',
    'app.processmonthlyresults.podelivery': '/app/process-monthly-results/podelivery',
    'app.processmonthlyresults.qualitative': '/app/process-monthly-results/qualitative',
    'app.processmonthlyresults.receivingdelivery': '/app/process-monthly-results/receiving-delivery',
    'app.processmonthlyresults.receivingquality': '/app/process-monthly-results/receivingquality',
    'app.processmonthlyresults.sixmonth': '/app/process-monthly-results/sixmonth',
    'app.processmonthlyresults.threemonth': '/app/process-monthly-results/threemonth',
    'app.processmonthlyresults.twelvemonth': '/app/process-monthly-results/twelvemonth',
    
    // Processtocommonrelation module
    'app.processtocommonrelation': '/app/process-common-relation',
    'app.processtocommonrelation.processlist': '/app/process-common-relation/list',
    'app.processtocommonrelation.processtocommoncriteria': '/app/process-common-relation/processtocommoncriteria',
    'app.processtocommonrelation.processtocommonrelationlist': '/app/process-common-relation/processtocommonrelationlist',
    'app.processtocommonrelation.processtocommonrelationquery': '/app/process-common-relation/processtocommonrelationquery',
    
    // Processtodefectrelation module
    'app.processtodefectrelation': '/app/processtodefectrelation',
    'app.processtodefectrelation.processtodefectrelationdefectcode': '/app/processtodefectrelation/processtodefectrelationdefectcode',
    'app.processtodefectrelation.processtodefectrelationlist': '/app/processtodefectrelation/processtodefectrelationlist',
    'app.processtodefectrelation.processtodefectrelationquery': '/app/processtodefectrelation/processtodefectrelationquery',
    
    // Programtoncrapprovalrelation module
    'app.programtoncrapprovalrelation': '/app/programtoncrapprovalrelation',
    'app.programtoncrapprovalrelation.programtoncrapprovalrelationlist': '/app/programtoncrapprovalrelation/programtoncrapprovalrelationlist',
    'app.programtoncrapprovalrelation.programtoncrapprovalrelationquery': '/app/programtoncrapprovalrelation/programtoncrapprovalrelationquery',
    'app.programtoncrapprovalrelation.programtoncrapprovalrelationresult': '/app/programtoncrapprovalrelation/programtoncrapprovalrelationresult',
    
    // Programtoplanapprovalrelation module
    'app.programtoplanapprovalrelation': '/app/programtoplanapprovalrelation',
    'app.programtoplanapprovalrelation.programtoplanapprovalrelationformview': '/app/programtoplanapprovalrelation/programtoplanapprovalrelationformview',
    'app.programtoplanapprovalrelation.programtoplanapprovalrelationlist': '/app/programtoplanapprovalrelation/programtoplanapprovalrelationlist',
    'app.programtoplanapprovalrelation.programtoplanapprovalrelationquery': '/app/programtoplanapprovalrelation/programtoplanapprovalrelationquery',
    
    // Programtoprojectrelation module
    'app.programtoprojectrelation': '/app/programtoprojectrelation',
    'app.programtoprojectrelation.programtoprojectrelationlist': '/app/programtoprojectrelation/programtoprojectrelationlist',
    'app.programtoprojectrelation.programtoprojectrelationprojectcode': '/app/programtoprojectrelation/programtoprojectrelationprojectcode',
    'app.programtoprojectrelation.programtoprojectrelationquery': '/app/programtoprojectrelation/programtoprojectrelationquery',
    
    // Projecttoncrapprovalrelation module
    'app.projecttoncrapprovalrelation': '/app/projecttoncrapprovalrelation',
    'app.projecttoncrapprovalrelation.projecttoncrapprovalrelationlist': '/app/projecttoncrapprovalrelation/projecttoncrapprovalrelationlist',
    'app.projecttoncrapprovalrelation.projecttoncrapprovalrelationquery': '/app/projecttoncrapprovalrelation/projecttoncrapprovalrelationquery',
    'app.projecttoncrapprovalrelation.projecttoncrapprovalrelationresult': '/app/projecttoncrapprovalrelation/projecttoncrapprovalrelationresult',
    
    // Projecttoprogramrelation module
    'app.projecttoprogramrelation': '/app/projecttoprogramrelation',
    'app.projecttoprogramrelation.projecttoprogramrelationlist': '/app/projecttoprogramrelation/projecttoprogramrelationlist',
    'app.projecttoprogramrelation.projecttoprogramrelationprogramcode': '/app/projecttoprogramrelation/projecttoprogramrelationprogramcode',
    'app.projecttoprogramrelation.projecttoprogramrelationquery': '/app/projecttoprogramrelation/projecttoprogramrelationquery',
    
    // Receivinginspection module
    'app.receivinginspection': '/app/receiving-inspection',
    'app.receivinginspection.nontraceableresult': '/app/receiving-inspection/nontraceableresult',
    'app.receivinginspection.receivinginspectioncriteria': '/app/receiving-inspection/receivinginspectioncriteria',
    'app.receivinginspection.receivinginspectionidentification': '/app/receiving-inspection/receivinginspectionidentification',
    'app.receivinginspection.receivinginspectionlist': '/app/receiving-inspection/list',
    'app.receivinginspection.traceableresult': '/app/receiving-inspection/traceableresult',
    
    // Recordtoolusage module
    'app.recordtoolusage': '/app/recordtoolusage',
    
    // Riadministration module
    'app.riadministration': '/app/ri-administration',
    
    // Riclause module
    'app.riclause': '/app/riclause',
    'app.riclause.riclauseformview': '/app/riclause/riclauseformview',
    'app.riclause.riclauselist': '/app/riclause/riclauselist',
    'app.riclause.riclausequery': '/app/riclause/riclausequery',
    
    // Riclausetocommonrelation module
    'app.riclausetocommonrelation': '/app/riclausetocommonrelation',
    'app.riclausetocommonrelation.riclauseidlist': '/app/riclausetocommonrelation/riclauseidlist',
    'app.riclausetocommonrelation.riclausetocommoncrit': '/app/riclausetocommonrelation/riclausetocommoncrit',
    'app.riclausetocommonrelation.riclausetocritclausequery': '/app/riclausetocommonrelation/riclausetocritclausequery',
    
    // Ricommoditytocommonrelation module
    'app.ricommoditytocommonrelation': '/app/ricommoditytocommonrelation',
    'app.ricommoditytocommonrelation.ricommoditycodelist': '/app/ricommoditytocommonrelation/ricommoditycodelist',
    'app.ricommoditytocommonrelation.ricommodityquery': '/app/ricommoditytocommonrelation/ricommodityquery',
    'app.ricommoditytocommonrelation.ricommoditytocommoncrit': '/app/ricommoditytocommonrelation/ricommoditytocommoncrit',
    
    // Ricommoncriteria module
    'app.ricommoncriteria': '/app/ricommoncriteria',
    'app.ricommoncriteria.ricommoncriteriadetail': '/app/ricommoncriteria/ricommoncriteriadetail',
    'app.ricommoncriteria.ricommoncriterialist': '/app/ricommoncriteria/ricommoncriterialist',
    'app.ricommoncriteria.ricommoncriteriaquery': '/app/ricommoncriteria/ricommoncriteriaquery',
    'app.ricommoncriteria.ricommoncriteriareview': '/app/ricommoncriteria/ricommoncriteriareview',
    'app.ricommoncriteria.ricommoncriteriausage': '/app/ricommoncriteria/ricommoncriteriausage',
    
    // Ridefaultcriteria module
    'app.ridefaultcriteria': '/app/ridefaultcriteria',
    
    // Rifai module
    'app.rifai': '/app/rifai',
    'app.rifai.rifaiinspect': '/app/rifai/rifaiinspect',
    'app.rifai.rifailist': '/app/rifai/rifailist',
    'app.rifai.rifaiquery': '/app/rifai/rifaiquery',
    
    // Rifaireport module
    'app.rifaireport': '/app/rifaireport',
    
    // Riinspectionleveltolotqty module
    'app.riinspectionleveltolotqty': '/app/riinspectionleveltolotqty',
    'app.riinspectionleveltolotqty.inspectionlevellist': '/app/riinspectionleveltolotqty/inspectionlevellist',
    'app.riinspectionleveltolotqty.inspectionlevellotqtyrel': '/app/riinspectionleveltolotqty/inspectionlevellotqtyrel',
    
    // Rilotcertificationletter module
    'app.rilotcertificationletter': '/app/rilotcertificationletter',
    
    // Rimaintainlocbyinspection module
    'app.rimaintainlocbyinspection': '/app/rimaintainlocbyinspection',
    'app.rimaintainlocbyinspection.rimaintainlocbyinspectionformview': '/app/rimaintainlocbyinspection/rimaintainlocbyinspectionformview',
    'app.rimaintainlocbyinspection.rimaintainlocbyinspectionlist': '/app/rimaintainlocbyinspection/rimaintainlocbyinspectionlist',
    'app.rimaintainlocbyinspection.rimaintainlocbyinspectionquery': '/app/rimaintainlocbyinspection/rimaintainlocbyinspectionquery',
    
    // Rimaintenance module
    'app.rimaintenance': '/app/ri-maintenance',
    'app.rimaintenance.rimaintenanceclausecode': '/app/ri-maintenance/rimaintenanceclausecode',
    'app.rimaintenance.rimaintenancedatedetail': '/app/ri-maintenance/rimaintenancedatedetail',
    'app.rimaintenance.rimaintenanceidentification': '/app/ri-maintenance/rimaintenanceidentification',
    'app.rimaintenance.rimaintenancelist': '/app/ri-maintenance/list',
    'app.rimaintenance.rimaintenancetraceablecodes': '/app/ri-maintenance/rimaintenancetraceablecodes',
    
    // Rimasterrelation module
    'app.rimasterrelation': '/app/rimasterrelation',
    'app.rimasterrelation.rimasterrelationfirstreceipt': '/app/rimasterrelation/rimasterrelationfirstreceipt',
    'app.rimasterrelation.rimasterrelationlist': '/app/rimasterrelation/rimasterrelationlist',
    'app.rimasterrelation.rimasterrelationquery': '/app/rimasterrelation/rimasterrelationquery',
    'app.rimasterrelation.rimasterrelationsampling': '/app/rimasterrelation/rimasterrelationsampling',
    'app.rimasterrelation.rimasterrelationskiplot': '/app/rimasterrelation/rimasterrelationskiplot',
    
    // Riparameters module
    'app.riparameters': '/app/riparameters',
    'app.riparameters.activation': '/app/riparameters/activation',
    'app.riparameters.codeusage': '/app/riparameters/codeusage',
    'app.riparameters.comments': '/app/riparameters/comments',
    'app.riparameters.criteria': '/app/riparameters/criteria',
    'app.riparameters.default': '/app/riparameters/default',
    'app.riparameters.integration': '/app/riparameters/integration',
    'app.riparameters.reportsetup': '/app/riparameters/reportsetup',
    'app.riparameters.revisionhistory': '/app/riparameters/revisionhistory',
    'app.riparameters.sampling': '/app/riparameters/sampling',
    'app.riparameters.sampling.automatic': '/app/riparameters/sampling/automatic',
    'app.riparameters.sampling.general': '/app/riparameters/sampling/general',
    'app.riparameters.skiplot': '/app/riparameters/skiplot',
    'app.riparameters.uiconfiguration': '/app/riparameters/uiconfiguration',
    'app.riparameters.uiconfiguration.identification': '/app/riparameters/uiconfiguration/identification',
    'app.riparameters.uiconfiguration.nontraceableresult': '/app/riparameters/uiconfiguration/nontraceableresult',
    'app.riparameters.uiconfiguration.traceableresult': '/app/riparameters/uiconfiguration/traceableresult',
    'app.riparameters.validation': '/app/riparameters/validation',
    
    // Ripartgrouptocommonrelation module
    'app.ripartgrouptocommonrelation.ripartgrouplist': '/app/ripartgrouptocommonrelation/ripartgrouplist',
    'app.ripartgrouptocommonrelation.ripartgroupquery': '/app/ripartgrouptocommonrelation/ripartgroupquery',
    'app.ripartgrouptocommonrelation.ripartgrouptocommoncrit': '/app/ripartgrouptocommonrelation/ripartgrouptocommoncrit',
    
    // Riprioritybyinspection module
    'app.riprioritybyinspection': '/app/riprioritybyinspection',
    'app.riprioritybyinspection.riprioritybyinspectionformview': '/app/riprioritybyinspection/riprioritybyinspectionformview',
    'app.riprioritybyinspection.riprioritybyinspectionlist': '/app/riprioritybyinspection/riprioritybyinspectionlist',
    'app.riprioritybyinspection.riprioritybyinspectionquery': '/app/riprioritybyinspection/riprioritybyinspectionquery',
    
    // Riprioritybypartnumber module
    'app.riprioritybypartnumber': '/app/riprioritybypartnumber',
    'app.riprioritybypartnumber.riprioritybypartnumberformview': '/app/riprioritybypartnumber/riprioritybypartnumberformview',
    'app.riprioritybypartnumber.riprioritybypartnumberlist': '/app/riprioritybypartnumber/riprioritybypartnumberlist',
    'app.riprioritybypartnumber.riprioritybypartnumberquery': '/app/riprioritybypartnumber/riprioritybypartnumberquery',
    
    // Riprioritybypolinenumber module
    'app.riprioritybypolinenumber': '/app/riprioritybypolinenumber',
    'app.riprioritybypolinenumber.riprioritybypolinenumberformview': '/app/riprioritybypolinenumber/riprioritybypolinenumberformview',
    'app.riprioritybypolinenumber.riprioritybypolinenumberlist': '/app/riprioritybypolinenumber/riprioritybypolinenumberlist',
    'app.riprioritybypolinenumber.riprioritybypolinenumberquery': '/app/riprioritybypolinenumber/riprioritybypolinenumberquery',
    
    // Riprioritybyproject module
    'app.riprioritybyproject': '/app/riprioritybyproject',
    'app.riprioritybyproject.riprioritybyprojectformview': '/app/riprioritybyproject/riprioritybyprojectformview',
    'app.riprioritybyproject.riprioritybyprojectlist': '/app/riprioritybyproject/riprioritybyprojectlist',
    'app.riprioritybyproject.riprioritybyprojectquery': '/app/riprioritybyproject/riprioritybyprojectquery',
    
    // Riskiplotgeneral module
    'app.riskiplotgeneral': '/app/riskiplotgeneral',
    'app.riskiplotgeneral.riskiplotgeneralformview': '/app/riskiplotgeneral/riskiplotgeneralformview',
    'app.riskiplotgeneral.riskiplotgenerallist': '/app/riskiplotgeneral/riskiplotgenerallist',
    'app.riskiplotgeneral.riskiplotgeneralquery': '/app/riskiplotgeneral/riskiplotgeneralquery',
    
    // Riskmanagement module
    'app.riskmanagement': '/app/risk-management',
    'app.riskmanagement.rskactionhistory': '/app/risk-management/rskactionhistory',
    'app.riskmanagement.rskapprovals': '/app/risk-management/rskapprovals',
    'app.riskmanagement.rskclosure': '/app/risk-management/rskclosure',
    'app.riskmanagement.rskidentification': '/app/risk-management/rskidentification',
    'app.riskmanagement.rskList': '/app/risk-management/list',
    'app.riskmanagement.rskprocessing': '/app/risk-management/rskprocessing',
    'app.riskmanagement.rsktaskplan': '/app/risk-management/rsktaskplan',
    
    // Rispecificcriteria module
    'app.rispecificcriteria': '/app/rispecificcriteria',
    'app.rispecificcriteria.rispecificcriteriaformview': '/app/rispecificcriteria/rispecificcriteriaformview',
    'app.rispecificcriteria.rispecificcriterialist': '/app/rispecificcriteria/rispecificcriterialist',
    'app.rispecificcriteria.rispecificcriteriaquery': '/app/rispecificcriteria/rispecificcriteriaquery',
    'app.rispecificcriteria.rispecificcriteriareview': '/app/rispecificcriteria/rispecificcriteriareview',
    'app.rispecificcriteria.rispecificcriteriausage': '/app/rispecificcriteria/rispecificcriteriausage',
    
    // Riwarning module
    'app.riwarning': '/app/riwarning',
    'app.riwarning.riwarningrecipient': '/app/riwarning/riwarningrecipient',
    'app.riwarning.riwarningschedule': '/app/riwarning/riwarningschedule',
    
    // RskNotificationTemplate module
    'app.rskNotificationTemplate': '/app/rsk-notification-template',
    
    // Rskescalation module
    'app.rskescalation': '/app/rskescalation',
    'app.rskescalation.rskescalationformview': '/app/rskescalation/rskescalationformview',
    'app.rskescalation.rskescalationlist': '/app/rskescalation/rskescalationlist',
    'app.rskescalation.rskescalationquery': '/app/rskescalation/rskescalationquery',
    
    // Rskprocessreporttype module
    'app.rskprocessreporttype': '/app/rskprocessreporttype',
    'app.rskprocessreporttype.rskprocessreporttypebodyandclosing': '/app/rskprocessreporttype/rskprocessreporttypebodyandclosing',
    'app.rskprocessreporttype.rskprocessreporttypegeneral': '/app/rskprocessreporttype/rskprocessreporttypegeneral',
    'app.rskprocessreporttype.rskprocessreporttypeintroduction': '/app/rskprocessreporttype/rskprocessreporttypeintroduction',
    'app.rskprocessreporttype.rskprocessreporttypelist': '/app/rskprocessreporttype/rskprocessreporttypelist',
    
    // Rskreports module
    'app.rskreports.rsktrackingreport': '/app/rskreports/rsktrackingreport',
    
    // Rsktype module
    'app.rsktype': '/app/rsktype',
    'app.rsktype.rsktypeactivation': '/app/rsktype/rsktypeactivation',
    'app.rsktype.rsktypecomments': '/app/rsktype/rsktypecomments',
    'app.rsktype.rsktypeintegration': '/app/rsktype/rsktypeintegration',
    'app.rsktype.rsktypelist': '/app/rsktype/rsktypelist',
    'app.rsktype.rsktypenotifications': '/app/rsktype/rsktypenotifications',
    'app.rsktype.rsktypenotifications.rsktypeescalation': '/app/rsktype/rsktypenotifications/rsktypeescalation',
    'app.rsktype.rsktypenotifications.rsktypenotification': '/app/rsktype/rsktypenotifications/rsktypenotification',
    'app.rsktype.rsktyperelations': '/app/rsktype/rsktyperelations',
    'app.rsktype.rsktyperelations.rsktyperelapprovalgroup': '/app/rsktype/rsktyperelations/rsktyperelapprovalgroup',
    'app.rsktype.rsktyperelations.rsktyperelcatype': '/app/rsktype/rsktyperelations/rsktyperelcatype',
    'app.rsktype.rsktyperelations.rsktyperelpotentialareasofimpact': '/app/rsktype/rsktyperelations/rsktyperelpotentialareasofimpact',
    'app.rsktype.rsktyperelations.rsktyperelprocessreport': '/app/rsktype/rsktyperelations/rsktyperelprocessreport',
    'app.rsktype.rsktypeuiconfig': '/app/rsktype/rsktypeuiconfig',
    'app.rsktype.rsktypeuiconfig.rskclosure': '/app/rsktype/rsktypeuiconfig/rskclosure',
    'app.rsktype.rsktypeuiconfig.rskidentification': '/app/rsktype/rsktypeuiconfig/rskidentification',
    'app.rsktype.rsktypeuiconfig.rskprocessing': '/app/rsktype/rsktypeuiconfig/rskprocessing',
    'app.rsktype.rsktypevoidrevisionreassignment': '/app/rsktype/rsktypevoidrevisionreassignment',
    
    // Rskvoid module
    'app.rskvoid': '/app/rskvoid',
    'app.rskvoid.rskvoidform': '/app/rskvoid/rskvoidform',
    'app.rskvoid.rskvoidlist': '/app/rskvoid/rskvoidlist',
    'app.rskvoid.rskvoidquery': '/app/rskvoid/rskvoidquery',
    
    // Serialassign module
    'app.serialassign': '/app/serial-assign',
    'app.serialassign.serialassignlist': '/app/serial-assign/list',
    
    // Serializedtestinspection module
    'app.serializedtestinspection': '/app/serialized-test-inspection',
    
    // Serialnumassignments module
    'app.serialnumassignments': '/app/serialnumassignments',
    'app.serialnumassignments.serialnumassignmentsformview': '/app/serialnumassignments/serialnumassignmentsformview',
    'app.serialnumassignments.serialnumassignmentslist': '/app/serialnumassignments/serialnumassignmentslist',
    'app.serialnumassignments.serialnumassignmentsquery': '/app/serialnumassignments/serialnumassignmentsquery',
    'app.serialnumassignments.serialnumassignmentstransactions': '/app/serialnumassignments/serialnumassignmentstransactions',
    
    // Sfedashboard module
    'app.sfedashboard': '/app/sfe-dashboard',
    'app.sfedashboard.sfeboardlist': '/app/sfe-dashboard/list',
    
    // Shopfloorexecution module
    'app.shopfloorexecution': '/app/shop-floor-execution',
    'app.shopfloorexecution.sfedetails': '/app/shop-floor-execution/details',
    'app.shopfloorexecution.sfeinstructions': '/app/shop-floor-execution/sfeinstructions',
    'app.shopfloorexecution.sfeipinspect': '/app/shop-floor-execution/sfeipinspect',
    'app.shopfloorexecution.sfeipinspect.sfeipinspectident': '/app/shop-floor-execution/sfeipinspect/sfeipinspectident',
    'app.shopfloorexecution.sfeipinspect.sfeipinspectinspect': '/app/shop-floor-execution/sfeipinspect/sfeipinspectinspect',
    'app.shopfloorexecution.sfeipinspect.sfeipinspectlist': '/app/shop-floor-execution/sfeipinspect/sfeipinspectlist',
    'app.shopfloorexecution.sfeipinspect.sfeipinspectresult': '/app/shop-floor-execution/sfeipinspect/sfeipinspectresult',
    'app.shopfloorexecution.sfelist': '/app/shop-floor-execution/list',
    'app.shopfloorexecution.sfenonconformance': '/app/shop-floor-execution/sfenonconformance',
    'app.shopfloorexecution.sfenonconformance.sfencactionhistory': '/app/shop-floor-execution/sfenonconformance/sfencactionhistory',
    'app.shopfloorexecution.sfenonconformance.sfencapprovals': '/app/shop-floor-execution/sfenonconformance/sfencapprovals',
    'app.shopfloorexecution.sfenonconformance.sfenccausecorrectiveaction': '/app/shop-floor-execution/sfenonconformance/sfenccausecorrectiveaction',
    'app.shopfloorexecution.sfenonconformance.sfencclosure': '/app/shop-floor-execution/sfenonconformance/sfencclosure',
    'app.shopfloorexecution.sfenonconformance.sfencdiscrepancy': '/app/shop-floor-execution/sfenonconformance/sfencdiscrepancy',
    'app.shopfloorexecution.sfenonconformance.sfencdisposition': '/app/shop-floor-execution/sfenonconformance/sfencdisposition',
    'app.shopfloorexecution.sfenonconformance.sfencidentification': '/app/shop-floor-execution/sfenonconformance/sfencidentification',
    'app.shopfloorexecution.sfenonconformance.sfenclist': '/app/shop-floor-execution/sfenonconformance/sfenclist',
    'app.shopfloorexecution.sfenonconformance.sfenctaskplan': '/app/shop-floor-execution/sfenonconformance/sfenctaskplan',
    'app.shopfloorexecution.sfenonconformance.sfenctypelist': '/app/shop-floor-execution/sfenonconformance/sfenctypelist',
    'app.shopfloorexecution.sfeoperations': '/app/shop-floor-execution/sfeoperations',
    'app.shopfloorexecution.sfeorderstatus': '/app/shop-floor-execution/sfeorderstatus',
    'app.shopfloorexecution.sfetestinspect': '/app/shop-floor-execution/sfetestinspect',
    'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate': '/app/shop-floor-execution/sfetestinspect/sfetestinspectcreate',
    'app.shopfloorexecution.sfetestinspect.sfetestinspectlist': '/app/shop-floor-execution/sfetestinspect/sfetestinspectlist',
    'app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate': '/app/shop-floor-execution/sfetestinspect/sfetestinspectnccreate',
    'app.shopfloorexecution.sfetraceableconfiguration': '/app/shop-floor-execution/sfetraceableconfiguration',
    'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval': '/app/shop-floor-execution/sfetraceableconfiguration/sfedeviceapproval',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcdetail',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetclist': '/app/shop-floor-execution/sfetraceableconfiguration/sfetclist',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmanageindenture',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureconfig': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureconfig',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturedm': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindenturedm',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureip': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureip',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturenc': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindenturenc',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureri': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureri',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturerouting': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindenturerouting',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureti': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureti',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmassdataentry': '/app/shop-floor-execution/sfetraceableconfiguration/sfetcmassdataentry',
    'app.shopfloorexecution.sfetransactions': '/app/shop-floor-execution/sfetransactions',
    'app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionsformview': '/app/shop-floor-execution/sfetransactions/sfetraceableelementtransactionsformview',
    'app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionslist': '/app/shop-floor-execution/sfetransactions/sfetraceableelementtransactionslist',
    
    // Snnotificationtemplate module
    'app.snnotificationtemplate': '/app/snnotificationtemplate',
    
    // Snparams module
    'app.snparams': '/app/snparams',
    'app.snparams.snparamscodeusage': '/app/snparams/snparamscodeusage',
    'app.snparams.snparamscomments': '/app/snparams/snparamscomments',
    'app.snparams.snparamsdeviceappr': '/app/snparams/snparamsdeviceappr',
    'app.snparams.snparamshistlist': '/app/snparams/snparamshistlist',
    'app.snparams.snparamsoperationroutes': '/app/snparams/snparamsoperationroutes',
    'app.snparams.snparamstestinspection': '/app/snparams/snparamstestinspection',
    'app.snparams.snparamstraceableconfig': '/app/snparams/snparamstraceableconfig',
    'app.snparams.snparamstraceableconfig.details': '/app/snparams/snparamstraceableconfig/details',
    'app.snparams.snparamstraceableconfig.report': '/app/snparams/snparamstraceableconfig/report',
    'app.snparams.snparamsuiconfig': '/app/snparams/snparamsuiconfig',
    'app.snparams.snparamsuiconfig.tcdetail': '/app/snparams/snparamsuiconfig/tcdetail',
    'app.snparams.snparamsvalidation': '/app/snparams/snparamsvalidation',
    
    // Snprocreporttype module
    'app.snprocreporttype': '/app/snprocreporttype',
    'app.snprocreporttype.snprocreporttypebody': '/app/snprocreporttype/snprocreporttypebody',
    'app.snprocreporttype.snprocreporttypegeneral': '/app/snprocreporttype/snprocreporttypegeneral',
    'app.snprocreporttype.snprocreporttypelist': '/app/snprocreporttype/snprocreporttypelist',
    
    // Snreports module
    'app.snreports': '/app/sn-reports',
    'app.snreports.mtbfreporting': '/app/sn-reports/mtbfreporting',
    'app.snreports.snreportslist': '/app/sn-reports/list',
    
    // Sourceinspection module
    'app.sourceinspection': '/app/source-inspection',
    'app.sourceinspection.sourceidentification': '/app/source-inspection/sourceidentification',
    'app.sourceinspection.sourceinspeectionlist': '/app/source-inspection/list',
    'app.sourceinspection.sourcelist': '/app/source-inspection/sourcelist',
    'app.sourceinspection.sourcenccriteriaselect': '/app/source-inspection/sourcenccriteriaselect',
    'app.sourceinspection.sourceresults': '/app/source-inspection/sourceresults',
    
    // Specificcalibration module
    'app.specificcalibration': '/app/specificcalibration',
    'app.specificcalibration.specificcalibrationdetail': '/app/specificcalibration/specificcalibrationdetail',
    'app.specificcalibration.specificcalibrationlist': '/app/specificcalibration/specificcalibrationlist',
    'app.specificcalibration.specificcalibrationquery': '/app/specificcalibration/specificcalibrationquery',
    
    // Specificcriteria module
    'app.specificcriteria': '/app/specificcriteria',
    'app.specificcriteria.specificcriteriaformview': '/app/specificcriteria/specificcriteriaformview',
    'app.specificcriteria.specificcriterialist': '/app/specificcriteria/specificcriterialist',
    'app.specificcriteria.specificcriteriaquery': '/app/specificcriteria/specificcriteriaquery',
    'app.specificcriteria.specificcriteriareview': '/app/specificcriteria/specificcriteriareview',
    'app.specificcriteria.specificcriteriausage': '/app/specificcriteria/specificcriteriausage',
    
    // Statisticalprocesscontrol module
    'app.statisticalprocesscontrol': '/app/statistical-process-control',
    'app.statisticalprocesscontrol.spclist': '/app/statistical-process-control/list',
    'app.statisticalprocesscontrol.spcparameters': '/app/statistical-process-control/spcparameters',
    'app.statisticalprocesscontrol.spcparameters.spcparameterscomments': '/app/statistical-process-control/spcparameters/spcparameterscomments',
    'app.statisticalprocesscontrol.spcparameters.spcparameterscontrol': '/app/statistical-process-control/spcparameters/spcparameterscontrol',
    'app.statisticalprocesscontrol.spcparameters.spcparametersgeneral': '/app/statistical-process-control/spcparameters/spcparametersgeneral',
    'app.statisticalprocesscontrol.spcparameters.spcparametersrevisionhistory': '/app/statistical-process-control/spcparameters/spcparametersrevisionhistory',
    'app.statisticalprocesscontrol.spcpastresults': '/app/statistical-process-control/spcpastresults',
    'app.statisticalprocesscontrol.spcpastresults.spcpastresultsdetails': '/app/statistical-process-control/spcpastresults/spcpastresultsdetails',
    'app.statisticalprocesscontrol.spcpastresults.spcpastresultslist': '/app/statistical-process-control/spcpastresults/spcpastresultslist',
    'app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery': '/app/statistical-process-control/spcpastresults/spcpastresultsquery',
    
    // Suppliercategory module
    'app.suppliercategory': '/app/supplier-category',
    'app.suppliercategory.suppliercat': '/app/supplier-category/list',
    'app.suppliercategory.suppliercategoryuiconfig': '/app/supplier-category/suppliercategoryuiconfig',
    'app.suppliercategory.suppliercategoryuiconfig.address': '/app/supplier-category/suppliercategoryuiconfig/address',
    'app.suppliercategory.suppliercategoryuiconfig.currentrating': '/app/supplier-category/suppliercategoryuiconfig/currentrating',
    'app.suppliercategory.suppliercategoryuiconfig.general': '/app/supplier-category/suppliercategoryuiconfig/general',
    'app.suppliercategory.suppliercategoryuiconfig.reportsetup': '/app/supplier-category/suppliercategoryuiconfig/reportsetup',
    'app.suppliercategory.suppliercategoryuiconfig.surveyresults': '/app/supplier-category/suppliercategoryuiconfig/surveyresults',
    
    // Suppliermanagement module
    'app.suppliermanagement': '/app/supplier-management',
    'app.suppliermanagement.bidcalculator': '/app/supplier-management/bidcalculator',
    'app.suppliermanagement.letterdistribution': '/app/supplier-management/letter-distribution',
    'app.suppliermanagement.letterdistribution.letterdistributionformview': '/app/supplier-management/letterdistribution/letterdistributionformview',
    'app.suppliermanagement.letterdistribution.letterdistributionlist': '/app/supplier-management/letterdistribution/letterdistributionlist',
    'app.suppliermanagement.letterdistribution.letterdistributionquery': '/app/supplier-management/letterdistribution/letterdistributionquery',
    'app.suppliermanagement.purchasingdetail': '/app/supplier-management/purchasing-detail',
    'app.suppliermanagement.purchasingdetail.gridview': '/app/supplier-management/purchasing-detail/grid-view',
    'app.suppliermanagement.purchasingdetail.poline': '/app/supplier-management/purchasingdetail/poline',
    'app.suppliermanagement.purchasingdetail.querybuild': '/app/supplier-management/purchasingdetail/querybuild',
    'app.suppliermanagement.purchasingdetail.receipts': '/app/supplier-management/purchasingdetail/receipts',
    'app.suppliermanagement.purchasingdetail.shipments': '/app/supplier-management/purchasingdetail/shipments',
    'app.suppliermanagement.suppliercommadmin': '/app/supplier-management/suppliercommadmin',
    'app.suppliermanagement.suppliercommadmin.bodytext': '/app/supplier-management/suppliercommadmin/bodytext',
    'app.suppliermanagement.suppliercommadmin.chart': '/app/supplier-management/suppliercommadmin/chart',
    'app.suppliermanagement.suppliercommadmin.closing': '/app/supplier-management/suppliercommadmin/closing',
    'app.suppliermanagement.suppliercommadmin.header': '/app/supplier-management/suppliercommadmin/header',
    'app.suppliermanagement.suppliercommadmin.introduction': '/app/supplier-management/suppliercommadmin/introduction',
    'app.suppliermanagement.suppliercommadmin.letterlist': '/app/supplier-management/suppliercommadmin/letterlist',
    'app.suppliermanagement.supplierrecovery': '/app/supplier-management/supplier-recovery',
    'app.suppliermanagement.viewmonthlyresults': '/app/supplier-management/monthly-results',
    'app.suppliermanagement.viewmonthlyresults.bycommoditycode': '/app/supplier-management/viewmonthlyresults/bycommoditycode',
    'app.suppliermanagement.viewmonthlyresults.bypartnumber': '/app/supplier-management/viewmonthlyresults/bypartnumber',
    'app.suppliermanagement.viewmonthlyresults.bysupplier': '/app/supplier-management/viewmonthlyresults/bysupplier',
    'app.suppliermanagement.viewmonthlyresults.suppliergridview': '/app/supplier-management/monthly-results/grid-view',
    'app.suppliermanagement.viewmonthlyresults.vmrquerybuild': '/app/supplier-management/viewmonthlyresults/vmrquerybuild',
    
    // Suppliermaster module
    'app.suppliermaster': '/app/supplier-master',
    'app.suppliermaster.smaddress': '/app/supplier-master/smaddress',
    'app.suppliermaster.smassociateddocuments': '/app/supplier-master/smassociateddocuments',
    'app.suppliermaster.smassociatedsubtiers': '/app/supplier-master/smassociatedsubtiers',
    'app.suppliermaster.smcommodity': '/app/supplier-master/smcommodity',
    'app.suppliermaster.smcurrentrating': '/app/supplier-master/smcurrentrating',
    'app.suppliermaster.smgeneral': '/app/supplier-master/smgeneral',
    'app.suppliermaster.smpartcertification': '/app/supplier-master/smpartcertification',
    'app.suppliermaster.smpartstatus': '/app/supplier-master/smpartstatus',
    'app.suppliermaster.smprocesscapability': '/app/supplier-master/smprocesscapability',
    'app.suppliermaster.smqualitativeanalysis': '/app/supplier-master/smqualitativeanalysis',
    'app.suppliermaster.smratinghistory': '/app/supplier-master/smratinghistory',
    'app.suppliermaster.smreportsetup': '/app/supplier-master/smreportsetup',
    'app.suppliermaster.smstatusupdate': '/app/supplier-master/smstatusupdate',
    'app.suppliermaster.smsupplierrecovery': '/app/supplier-master/smsupplierrecovery',
    'app.suppliermaster.smsurveyresults': '/app/supplier-master/smsurveyresults',
    'app.suppliermaster.supplierlist': '/app/supplier-master/list',
    'app.suppliermaster.supplierquery': '/app/supplier-master/query',
    
    // Tcmhostinventory module
    'app.tcmhostinventory': '/app/tcmhostinventory',
    'app.tcmhostinventory.tcmhostinventorylist': '/app/tcmhostinventory/tcmhostinventorylist',
    
    // Tcmnotificationtemplate module
    'app.tcmnotificationtemplate': '/app/tcmnotificationtemplate',
    
    // Tcmtransactionin module
    'app.tcmtransactionin': '/app/tcmtransactionin',
    
    // Tcmtransactionout module
    'app.tcmtransactionout': '/app/tcmtransactionout',
    
    // Tcmworkorderrelation module
    'app.tcmworkorderrelation': '/app/tcmworkorderrelation',
    'app.tcmworkorderrelation.tcmworkorderrelationlist': '/app/tcmworkorderrelation/tcmworkorderrelationlist',
    
    // Tcsessionvariables module
    'app.tcsessionvariables': '/app/tcsessionvariables',
    
    // Temperaturecontrolledmaterial module
    'app.temperaturecontrolledmaterial': '/app/temperature-controlled-material',
    
    // Testinspect module
    'app.testinspect.testinspectcreate': '/app/testinspect/testinspectcreate',
    'app.testinspect.testinspectnccreate': '/app/testinspect/testinspectnccreate',
    
    // Tmcoursetemplate module
    'app.tmcoursetemplate': '/app/tmcoursetemplate',
    'app.tmcoursetemplate.tmcoursetemplatecourse': '/app/tmcoursetemplate/tmcoursetemplatecourse',
    'app.tmcoursetemplate.tmcoursetemplatelist': '/app/tmcoursetemplate/tmcoursetemplatelist',
    
    // Tmescalation module
    'app.tmescalation': '/app/tmescalation',
    'app.tmescalation.tmescalationformview': '/app/tmescalation/tmescalationformview',
    'app.tmescalation.tmescalationlist': '/app/tmescalation/tmescalationlist',
    'app.tmescalation.tmescalationquery': '/app/tmescalation/tmescalationquery',
    
    // Traceablebom module
    'app.traceablebom': '/app/traceablebom',
    'app.traceablebom.traceablebomlowerrel': '/app/traceablebom/traceablebomlowerrel',
    'app.traceablebom.traceablebomquery': '/app/traceablebom/traceablebomquery',
    'app.traceablebom.traceablebomupperlist': '/app/traceablebom/traceablebomupperlist',
    
    // Traceableconfiguration module
    'app.traceableconfiguration': '/app/traceable-configuration',
    'app.traceableconfiguration.deviceapproval': '/app/traceable-configuration/deviceapproval',
    'app.traceableconfiguration.tcdetail': '/app/traceable-configuration/tcdetail',
    'app.traceableconfiguration.tclist': '/app/traceable-configuration/list',
    'app.traceableconfiguration.tcmanageindenture': '/app/traceable-configuration/tcmanageindenture',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureconfig': '/app/traceable-configuration/tcmanageindenture/tcmanageindentureconfig',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindenturedm': '/app/traceable-configuration/tcmanageindenture/tcmanageindenturedm',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureeventhistory': '/app/traceable-configuration/tcmanageindenture/tcmanageindentureeventhistory',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureip': '/app/traceable-configuration/tcmanageindenture/tcmanageindentureip',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindenturelogevents': '/app/traceable-configuration/tcmanageindenture/tcmanageindenturelogevents',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindenturenc': '/app/traceable-configuration/tcmanageindenture/tcmanageindenturenc',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureri': '/app/traceable-configuration/tcmanageindenture/tcmanageindentureri',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindenturerouting': '/app/traceable-configuration/tcmanageindenture/tcmanageindenturerouting',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureti': '/app/traceable-configuration/tcmanageindenture/tcmanageindentureti',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureviewevent': '/app/traceable-configuration/tcmanageindenture/tcmanageindentureviewevent',
    'app.traceableconfiguration.tcmassdataentry': '/app/traceable-configuration/tcmassdataentry',
    
    // Traceableelementtransactions module
    'app.traceableelementtransactions': '/app/traceableelementtransactions',
    'app.traceableelementtransactions.traceableelementtransactionsformview': '/app/traceableelementtransactions/traceableelementtransactionsformview',
    'app.traceableelementtransactions.traceableelementtransactionslist': '/app/traceableelementtransactions/traceableelementtransactionslist',
    'app.traceableelementtransactions.traceableelementtransactionsquery': '/app/traceableelementtransactions/traceableelementtransactionsquery',
    
    // Traceelementstatus module
    'app.traceelementstatus': '/app/traceelementstatus',
    'app.traceelementstatus.traceelementstatusformview': '/app/traceelementstatus/traceelementstatusformview',
    'app.traceelementstatus.traceelementstatuslist': '/app/traceelementstatus/traceelementstatuslist',
    'app.traceelementstatus.traceelementstatusquery': '/app/traceelementstatus/traceelementstatusquery',
    
    // Trainingmanagement module
    'app.trainingmanagement': '/app/training-management',
    'app.trainingmanagement.tmclassscheduling': '/app/training-management/tmclassscheduling',
    'app.trainingmanagement.tmclassscheduling.classschedulinglist': '/app/training-management/tmclassscheduling/classschedulinglist',
    'app.trainingmanagement.tmclassscheduling.tmclass': '/app/training-management/tmclassscheduling/tmclass',
    'app.trainingmanagement.tmclassscheduling.tmscheduling': '/app/training-management/tmclassscheduling/tmscheduling',
    'app.trainingmanagement.tmjobtoskill': '/app/training-management/tmjobtoskill',
    'app.trainingmanagement.tmjobtoskill.tmjobtoskilllist': '/app/training-management/tmjobtoskill/tmjobtoskilllist',
    'app.trainingmanagement.tmjobtoskill.tmjobtoskillquery': '/app/training-management/tmjobtoskill/tmjobtoskillquery',
    'app.trainingmanagement.tmjobtoskill.tmjobtoskillrelation': '/app/training-management/tmjobtoskill/tmjobtoskillrelation',
    'app.trainingmanagement.tmjobtype': '/app/training-management/tmjobtype',
    'app.trainingmanagement.tmjobtype.tmjobtypeformview': '/app/training-management/tmjobtype/tmjobtypeformview',
    'app.trainingmanagement.tmjobtype.tmjobtypelist': '/app/training-management/tmjobtype/tmjobtypelist',
    'app.trainingmanagement.tmjobtype.tmjobtypequery': '/app/training-management/tmjobtype/tmjobtypequery',
    'app.trainingmanagement.tmpersonnelclass': '/app/training-management/tmpersonnelclass',
    'app.trainingmanagement.tmpersonnelclass.tmpersonnelclassformview': '/app/training-management/tmpersonnelclass/tmpersonnelclassformview',
    'app.trainingmanagement.tmpersonnelclass.tmpersonnelclasslist': '/app/training-management/tmpersonnelclass/tmpersonnelclasslist',
    'app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery': '/app/training-management/tmpersonnelclass/tmpersonnelclassquery',
    'app.trainingmanagement.tmpersonnelmaster': '/app/training-management/personnel-master',
    'app.trainingmanagement.tmpersonnelmaster.personnelmaster': '/app/training-management/tmpersonnelmaster/personnelmaster',
    'app.trainingmanagement.tmpersonnelmaster.tmbusinessunit': '/app/training-management/tmpersonnelmaster/tmbusinessunit',
    'app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist': '/app/training-management/personnel-master/list',
    'app.trainingmanagement.tmpersonneltoskillrelation': '/app/training-management/tmpersonneltoskillrelation',
    'app.trainingmanagement.tmpersonneltoskillrelation.tmpersonneltoskillrelationlist': '/app/training-management/tmpersonneltoskillrelation/tmpersonneltoskillrelationlist',
    'app.trainingmanagement.tmpersonneltoskillrelation.tmskillrelationlist': '/app/training-management/tmpersonneltoskillrelation/tmskillrelationlist',
    'app.trainingmanagement.tmpersonneltype': '/app/training-management/tmpersonneltype',
    'app.trainingmanagement.tmpersonneltype.tmpersonneltypeformview': '/app/training-management/tmpersonneltype/tmpersonneltypeformview',
    'app.trainingmanagement.tmpersonneltype.tmpersonneltypelist': '/app/training-management/tmpersonneltype/tmpersonneltypelist',
    'app.trainingmanagement.tmpersonneltype.tmpersonneltypequery': '/app/training-management/tmpersonneltype/tmpersonneltypequery',
    'app.trainingmanagement.tmreports': '/app/training-management/tmreports',
    'app.trainingmanagement.tmreports.skilllevelbypersonnel': '/app/training-management/tmreports/skilllevelbypersonnel',
    'app.trainingmanagement.tmreports.skillsexpiration': '/app/training-management/tmreports/skillsexpiration',
    'app.trainingmanagement.tmsetup': '/app/training-management/tmsetup',
    'app.trainingmanagement.tmsetup.tmsetupcomments': '/app/training-management/tmsetup/tmsetupcomments',
    'app.trainingmanagement.tmsetup.tmsetupescalation': '/app/training-management/tmsetup/tmsetupescalation',
    'app.trainingmanagement.tmsetup.tmsetuplist': '/app/training-management/tmsetup/tmsetuplist',
    'app.trainingmanagement.tmsetup.tmsetupvalidation': '/app/training-management/tmsetup/tmsetupvalidation',
    'app.trainingmanagement.tmskilllevel': '/app/training-management/tmskilllevel',
    'app.trainingmanagement.tmskilllevel.tmskillleveldetail': '/app/training-management/tmskilllevel/tmskillleveldetail',
    'app.trainingmanagement.tmskilllevel.tmskilllevellist': '/app/training-management/tmskilllevel/tmskilllevellist',
    'app.trainingmanagement.tmskilllevel.tmskilllevelquery': '/app/training-management/tmskilllevel/tmskilllevelquery',
    'app.trainingmanagement.tmskilllevel.tmskillleveltraining': '/app/training-management/tmskilllevel/tmskillleveltraining',
    
    // Transfer module
    'app.transfer': '/app/transfer',
    'app.transfer.transferlist': '/app/transfer/list',
    
    // Unauthorizeddocumentviewer module
    'app.unauthorizeddocumentviewer': '/app/unauthorized-document-viewer',
    'app.unauthorizeddocumentviewer.unauthorizeddocumentviewerlist': '/app/unauthorized-document-viewer/unauthorizeddocumentviewerlist',
    'app.unauthorizeddocumentviewer.unauthorizeddocumentviewerquery': '/app/unauthorized-document-viewer/query',
    
    // Viewallocations module
    'app.viewallocations': '/app/viewallocations',
    'app.viewallocations.viewallocationslist': '/app/viewallocations/viewallocationslist',
    
    // Viewconsumabletransactions module
    'app.viewconsumabletransactions': '/app/viewconsumabletransactions',
    'app.viewconsumabletransactions.viewconsumabletransactionsformview': '/app/viewconsumabletransactions/viewconsumabletransactionsformview',
    'app.viewconsumabletransactions.viewconsumabletransactionslist': '/app/viewconsumabletransactions/viewconsumabletransactionslist',
    'app.viewconsumabletransactions.viewconsumabletransactionsquery': '/app/viewconsumabletransactions/viewconsumabletransactionsquery',
    
    // Viewdpmresults module
    'app.viewdpmresults': '/app/viewdpmresults',
    'app.viewdpmresults.viewdpmresultsformview': '/app/viewdpmresults/viewdpmresultsformview',
    'app.viewdpmresults.viewdpmresultsiprecord': '/app/viewdpmresults/viewdpmresultsiprecord',
    'app.viewdpmresults.viewdpmresultslist': '/app/viewdpmresults/viewdpmresultslist',
    'app.viewdpmresults.viewdpmresultsquery': '/app/viewdpmresults/viewdpmresultsquery',
    
    // Viewtransactions module
    'app.viewtransactions': '/app/viewtransactions',
    'app.viewtransactions.viewtransactionslist': '/app/viewtransactions/viewtransactionslist',
    
    // Workinstruction module
    'app.workinstruction': '/app/work-instruction',
    'app.workinstruction.wilist': '/app/work-instruction/list',
    'app.workinstruction.workinstructionlist': '/app/work-instruction/workinstructionlist',
    'app.workinstruction.workinstructionquery': '/app/work-instruction/workinstructionquery',
    'app.workinstruction.workinstructionspecificcriteria': '/app/work-instruction/workinstructionspecificcriteria',
    'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritformview': '/app/work-instruction/workinstructionspecificcriteria/workinstructionspeccritformview',
    'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritlist': '/app/work-instruction/workinstructionspecificcriteria/workinstructionspeccritlist',
    'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritreview': '/app/work-instruction/workinstructionspecificcriteria/workinstructionspeccritreview',
    'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritusage': '/app/work-instruction/workinstructionspecificcriteria/workinstructionspeccritusage',
    'app.workinstruction.workinstructionspecificinstructions': '/app/work-instruction/workinstructionspecificinstructions',
    'app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionsdata': '/app/work-instruction/workinstructionspecificinstructions/workinstructionspecificinstructionsdata',
    'app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionslist': '/app/work-instruction/workinstructionspecificinstructions/workinstructionspecificinstructionslist',
    'app.workinstruction.workinstructionsteprelation': '/app/work-instruction/workinstructionsteprelation',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria': '/app/work-instruction/workinstructionsteprelation/workinstructionstepspecificcriteria',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritdetail': '/app/work-instruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritdetail',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritlist': '/app/work-instruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritlist',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritreview': '/app/work-instruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritreview',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritusage': '/app/work-instruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritusage',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions': '/app/work-instruction/workinstructionsteprelation/workinstructionstepspecificinstructions',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionsdata': '/app/work-instruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionsdata',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist': '/app/work-instruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionslist',
    'app.workinstruction.workorderapproval': '/app/work-instruction/workorderapproval',
    'app.workinstruction.workordersteprelation': '/app/work-instruction/workordersteprelation',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria': '/app/work-instruction/workordersteprelation/workorderstepspecificcriteria',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritformview': '/app/work-instruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritformview',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritlist': '/app/work-instruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritlist',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritreview': '/app/work-instruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritreview',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritusage': '/app/work-instruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritusage',
    'app.workinstruction.workordersteprelation.workorderstepspecificinstructions': '/app/work-instruction/workordersteprelation/workorderstepspecificinstructions',
    'app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionsdata': '/app/work-instruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionsdata',
    'app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist': '/app/work-instruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionslist',
    'app.workinstruction.workordersteprelation.workorderworkorderapproval': '/app/work-instruction/workordersteprelation/workorderworkorderapproval',
    
    // Workordertraveller module
    'app.workordertraveller': '/app/work-order-traveller',
    'app.workordertraveller.wotlist': '/app/work-order-traveller/list',
    
    // IP Common Criteria module
    'app.ipcommoncriteria': '/app/ipcommoncriteria',
    'app.ipcommoncriteria.ipcommoncriteriaquery': '/app/ipcommoncriteria/ipcommoncriteriaquery',
    'app.ipcommoncriteria.ipcommoncriterialist': '/app/ipcommoncriteria/ipcommoncriterialist',
    'app.ipcommoncriteria.ipcommoncriteriadetail': '/app/ipcommoncriteria/ipcommoncriteriadetail',
    'app.ipcommoncriteria.ipcommoncriteriareview': '/app/ipcommoncriteria/ipcommoncriteriareview'
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private location: Location,
    private componentReloadService: ComponentReloadService,
    public stateInfoService: StateInfoService
  ) {
    console.log('NavigationService initialized - Angular Router utilities ready');
  }

  /**
   * Get current state information (compatibility method)
   * Replaces UI-Router's $state.current functionality
   */
  getCurrentState(): any {
    // Convert current Angular route to UI-Router-like state object
    const url = this.router.url;
    const stateName = this.routeToStateName(url);
    
    return {
      name: stateName,
      url: url,
      params: this.route.snapshot.queryParams,
      // Add other state properties as needed during migration
    };
  }

  /**
   * Get current route parameters (compatibility method)
   * Replaces UI-Router's $stateParams functionality
   */
  getCurrentParams(): any {
    return {
      ...this.stateInfoService.getCurrentStateParams()
    };
  }

  /**
   * Navigate to a URL using Angular Router (native method)
   */
  navigateByUrl(url: string, extras?: any): Promise<boolean> {
    return this.router.navigateByUrl(url, extras);
  }

  /**
   * Go back in browser history
   */
  goBack(): void {
    this.location.back();
  }

  /**
   * Reload current route (compatibility method)
   * Replaces UI-Router's $state.reload() functionality
   */
  reload(): Promise<boolean> {
    const currentUrl = this.router.url;
    return this.router.navigateByUrl('/', { skipLocationChange: true })
      .then(() => this.router.navigate([currentUrl]));
  }

  /**
   * Convert Angular Router path to UI-Router state name
   * Used for backwards compatibility
   */
  private routeToStateName(route: string): string {
    // Convert route path back to state name format
    //, Example: '/app/code-maintenance' -> 'app.codeMaintenance'
    
    if (route.startsWith('/app')) {
      return route.replace(/\//g, '.').substring(1);
    }
    
    return route;
  }

  /**
   * Get all available state mappings (for debugging)
   */
  getStateMappings(): { [key: string]: string } {
    return { ...this.stateToRouteMap };
  }

  /**
   * Get Angular Router path for a given UI-Router state name
   * @param stateName The UI-Router state name
   * @returns The corresponding Angular Router path
   */
  getRouteForState(stateName: string): string {
    // First check if we have a direct mapping
    if (this.stateToRouteMap[stateName]) {
      return this.stateToRouteMap[stateName];
    }
    
    // If no direct mapping, convert UI-Router format to Angular Router format
    // Convert dots to slashes: app.dashboard -> app/dashboard -> /app/dashboard
    let route = stateName.replace(/\./g, '/');
    
    // Ensure route starts with /
    if (!route.startsWith('/')) {
      route = '/' + route;
    }
    
    return route;
  }

  /**
   * Schedule component for reload on next navigation
   * Used for enterprise-level component reload management
   */
  scheduleComponentReload(url: string): void {
    const urlParts = url.split('/');
    const targetComponent = urlParts[urlParts.length - 1].split('?')[0];
    this.componentReloadService.addReloadTarget(targetComponent);
  }

  /**
   * Navigate to URL and reload specific component
   * Integrates with ComponentReloadService for targeted reloading
   */
  navigateWithReload(url: string, stateData?: any): Promise<boolean> {
    const [basePath] = url.split('?');

    // Schedule reload logic if needed
    this.scheduleComponentReload(basePath);

    // Merge provided stateData with current history.state (if no stateData is provided)
    const finalState = stateData && Object.keys(stateData).length > 0
      ? { ...stateData }
      : { ...this.stateInfoService.getCurrentStateParams() };

    // Navigate using state only (not in URL)
    return this.router.navigate([basePath], { state: finalState });
  }

  navigate(url: any[], queryParams?: any): Promise<boolean> {
    return this.router.navigate(url, { state: queryParams });
  }

  private parseQueryString(queryString?: string): any {
    if (!queryString) return {};
    const params = new URLSearchParams(queryString);
    const result: any = {};
    params.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }

}
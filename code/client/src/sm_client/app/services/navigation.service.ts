import { Injectable } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ComponentReloadService } from './component-reload.service';
import { TipSharedService } from '../sharedTools/tipSharedService.service';
import { StateInfo, StateInfoService } from '../common/stateInfoService/stateInfoService.service';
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
    'app.accesscontrol': '/app/accesscontrol',
    'app.accesscontrol.aclist': '/app/accesscontrol/aclist',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupcmtyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupcmtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupdispcdrel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupdispcdrel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupdmtyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupdmtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupfmetyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupfmetyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupgttyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupgttyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygrouplist': '/app/accesscontrol/acsecuritygroup/acsecuritygrouplist',
    'app.accesscontrol.acsecuritygroup.acsecuritygrouploginid': '/app/accesscontrol/acsecuritygroup/acsecuritygrouploginid',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupnctyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupnctyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupquery': '/app/accesscontrol/acsecuritygroup/acsecuritygroupquery',
    'app.accesscontrol.acsecuritygroup.acsecuritygrouprsktyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygrouprsktyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupsecurityview': '/app/accesscontrol/acsecuritygroup/acsecuritygroupsecurityview',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupsprtyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupsprtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupamtyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupamtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupapprovalrel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupapprovalrel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupapqtyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupapqtyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupcatyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupcatyperel',
    'app.accesscontrol.acsecuritygroup.acsecuritygroupchtyperel': '/app/accesscontrol/acsecuritygroup/acsecuritygroupchtyperel',
    'app.accesscontrol.acsecuritygroup.itemmasteruiconfig': '/app/accesscontrol/acsecuritygroup/itemmasteruiconfig',
    'app.accesscontrol.acsecuritygroup.itemmasteruiconfig.partnumber': '/app/accesscontrol/acsecuritygroup/itemmasteruiconfig/partnumber',
    'app.accesscontrol.acsecuritygroup.itemmasteruiconfig.query': '/app/accesscontrol/acsecuritygroup/itemmasteruiconfig/query',
    'app.accesscontrol.acworkday': '/app/accesscontrol/acworkday',
    'app.accesscontrol.acworkday.acworkdayformview': '/app/accesscontrol/acworkday/acworkdayformview',
    'app.accesscontrol.acworkday.acworkdaylist': '/app/accesscontrol/acworkday/acworkdaylist',
    'app.accesscontrol.businessunitsetup': '/app/accesscontrol/businessunitsetup',
    'app.accesscontrol.businessunitsetup.businessunitactivation': '/app/accesscontrol/businessunitsetup/businessunitactivation',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitautosampling',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.agentlog': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitautosampling/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.schedule': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitautosampling/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitdpmresults',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults.agentlog': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitdpmresults/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults.schedule': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitdpmresults/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationescalation',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation.agentlog': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationescalation/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation.schedule': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationescalation/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationeventviewer': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationeventviewer',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationsmtpconfig': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitemailintegration/emailintegrationsmtpconfig',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.agentlog': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.maintainence': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/maintainence',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.options': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/options',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.schedule': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitlabordatasync/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitletterdistribution',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution.agentlog': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitletterdistribution/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution.schedule': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitletterdistribution/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitpodetail',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.agentlog': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitpodetail/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.options': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitpodetail/options',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.schedule': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitpodetail/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitriroutings',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.agentlog': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitriroutings/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.options': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitriroutings/options',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.schedule': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitriroutings/schedule',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.agentlog': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult/agentlog',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.calculateSr': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult/calculatesr',
    'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.schedule': '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult/schedule',
    'app.accesscontrol.businessunitsetup.businessunitintegration': '/app/accesscontrol/businessunitsetup/businessunitintegration',
    'app.accesscontrol.businessunitsetup.businessunitinterface': '/app/accesscontrol/businessunitsetup/businessunitinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitautomationinterface': '/app/accesscontrol/businessunitsetup/businessunitinterface/businessunitautomationinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitdeltekinterface': '/app/accesscontrol/businessunitsetup/businessunitinterface/businessunitdeltekinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitgeneralinterface': '/app/accesscontrol/businessunitsetup/businessunitinterface/businessunitgeneralinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitoracleinterface': '/app/accesscontrol/businessunitsetup/businessunitinterface/businessunitoracleinterface',
    'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitoutboundinterface': '/app/accesscontrol/businessunitsetup/businessunitinterface/businessunitoutboundinterface',
    'app.accesscontrol.businessunitsetup.businessunitlist': '/app/accesscontrol/businessunitsetup/businessunitlist',
    'app.accesscontrol.businessunitsetup.businessunitsetupdetails': '/app/accesscontrol/businessunitsetup/businessunitsetupdetails',
    'app.accesscontrol.globalproductparameters': '/app/accesscontrol/globalproductparameters',
    'app.accesscontrol.globalproductparameters.globalproductparametersactivation': '/app/accesscontrol/globalproductparameters/globalproductparametersactivation',
    'app.accesscontrol.globalproductparameters.globalproductparameterscomment': '/app/accesscontrol/globalproductparameters/globalproductparameterscomment',
    'app.accesscontrol.globalproductparameters.globalproductparameterscompanysetup': '/app/accesscontrol/globalproductparameters/globalproductparameterscompanysetup',
    'app.accesscontrol.globalproductparameters.globalproductparametersdmviewerlist': '/app/accesscontrol/globalproductparameters/globalproductparametersdmviewerlist',
    'app.accesscontrol.globalproductparameters.globalproductparametershistory': '/app/accesscontrol/globalproductparameters/globalproductparametershistory',
    'app.accesscontrol.globalproductparameters.globalproductparameterspasswordrequirements': '/app/accesscontrol/globalproductparameters/globalproductparameterspasswordrequirements',
    'app.accesscontrol.importexportbusettings': '/app/accesscontrol/importexportbusettings',
    'app.accesscontrol.loginid': '/app/accesscontrol/loginid',
    'app.accesscontrol.loginid.currentbusinessunit': '/app/accesscontrol/loginid/currentbusinessunit',
    'app.accesscontrol.loginid.exportlicenselist': '/app/accesscontrol/loginid/exportlicenselist',
    'app.accesscontrol.loginid.loginiddetails': '/app/accesscontrol/loginid/loginiddetails',
    'app.accesscontrol.loginid.loginidlist': '/app/accesscontrol/loginid/loginidlist',
    'app.accesscontrol.loginid.loginidprogramcodeaccess': '/app/accesscontrol/loginid/loginidprogramcodeaccess',
    'app.accesscontrol.loginid.loginidprojectaccess': '/app/accesscontrol/loginid/loginidprojectaccess',
    'app.accesscontrol.loginid.loginidquery': '/app/accesscontrol/loginid/loginidquery',
    'app.accesscontrol.loginid.loginidsecuritygrouplist': '/app/accesscontrol/loginid/loginidsecuritygrouplist',
    'app.accesscontrol.loginid.loginidsupplieraccess': '/app/accesscontrol/loginid/loginidsupplieraccess',
    'app.accesscontrol.menuitemaccess': '/app/accesscontrol/menuitemaccess',
    'app.accesscontrol.menuitemaccess.menuitemaccessdetails': '/app/accesscontrol/menuitemaccess/menuitemaccessdetails',
    'app.accesscontrol.menuitemaccess.securitygrouplist': '/app/accesscontrol/menuitemaccess/securitygrouplist',
    'app.accesscontrol.serverlogmaintenance': '/app/accesscontrol/serverlogmaintenance',
    'app.accesscontrol.transactionlog': '/app/accesscontrol/transactionlog',
    'app.accesscontrol.transactionlog.transactionloglist': '/app/accesscontrol/transactionlog/transactionloglist',
    'app.accesscontrol.transactionlog.transactionlogquery': '/app/accesscontrol/transactionlog/transactionlogquery',
    
    // Job Code module (Access Control - redirects to Training Management)
    'app.jobcode': '/app/trainingmanagement/tmjobtype',
    'app.jobcode.jobcodequery': '/app/trainingmanagement/tmjobtype/tmjobtypequery',
    'app.jobcode.jobcodelist': '/app/trainingmanagement/tmjobtype/tmjobtypelist',
    'app.jobcode.jobcodeformview': '/app/trainingmanagement/tmjobtype/tmjobtypeformview',
    
    // Personnel Class module (Access Control - redirects to Training Management)
    'app.personnelclass': '/app/trainingmanagement/tmpersonnelclass',
    'app.personnelclass.personnelclassquery': '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclassquery',
    'app.personnelclass.personnelclasslist': '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclasslist',
    'app.personnelclass.personnelclassformview': '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclassformview',
    
    // Personnel Type module (Access Control - redirects to Training Management)
    'app.personneltype': '/app/trainingmanagement/tmpersonneltype',
    'app.personneltype.personneltypequery': '/app/trainingmanagement/tmpersonneltype/tmpersonneltypequery',
    'app.personneltype.personneltypelist': '/app/trainingmanagement/tmpersonneltype/tmpersonneltypelist',
    'app.personneltype.personneltypeformview': '/app/trainingmanagement/tmpersonneltype/tmpersonneltypeformview',
    
    // Advproductquality module
    'app.advproductquality': '/app/advproductquality',
    'app.advproductquality.apqactionhistory': '/app/advproductquality/apqactionhistory',
    'app.advproductquality.apqadministration': '/app/advproductquality/apqadministration',
    'app.advproductquality.apqapprovals': '/app/advproductquality/apqapprovals',
    'app.advproductquality.apqclosure': '/app/advproductquality/apqclosure',
    'app.advproductquality.apqidentification': '/app/advproductquality/apqidentification',
    'app.advproductquality.apqlist': '/app/advproductquality/apqlist',
    'app.advproductquality.apqprocessing': '/app/advproductquality/apqprocessing',
    'app.advproductquality.apqreports': '/app/advproductquality/apqreports',
    'app.advproductquality.apqtaskplan': '/app/advproductquality/apqtaskplan',
    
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
    'app.auditadministration': '/app/auditadministration',
    'app.auditadministration.amaudittypetocommonrelation': '/app/auditadministration/amaudittypetocommonrelation',
    'app.auditadministration.amnotificationtemplate': '/app/auditadministration/amnotificationtemplate',
    'app.auditadministration.ampassfailcode': '/app/auditadministration/ampassfailcode',
    'app.auditadministration.amspecificcriteria': '/app/auditadministration/amspecificcriteria',
    'app.auditadministration.amtocarelationreport': '/app/auditadministration/amtocarelationreport',
    'app.auditadministration.auditcompletionreport': '/app/auditadministration/auditcompletionreport',
    'app.auditadministration.auditschedulecalendarreport': '/app/auditadministration/auditschedulecalendarreport',
    'app.auditadministration.auditschedulereport': '/app/auditadministration/auditschedulereport',
    
    // Auditobjectivecomments module
    'app.auditobjectivecomments': '/app/auditobjectivecomments',
    'app.auditobjectivecomments.auditobjectivecommentsformview': '/app/auditobjectivecomments/auditobjectivecommentsformview',
    'app.auditobjectivecomments.auditobjectivecommentslist': '/app/auditobjectivecomments/auditobjectivecommentslist',
    'app.auditobjectivecomments.auditobjectivecommentsquery': '/app/auditobjectivecomments/auditobjectivecommentsquery',
    
    // Auditprocess module
    'app.auditprocess': '/app/auditprocess',
    'app.auditprocess.auditidentification': '/app/auditprocess/auditidentification',
    'app.auditprocess.auditlist': '/app/auditprocess/auditlist',
    'app.auditprocess.auditresult': '/app/auditprocess/auditresult',
    'app.auditprocess.offlineaudit': '/app/auditprocess/offlineaudit',
    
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
    'app.cavoid': '/app/cavoid',
    'app.cavoid.cavoidform': '/app/cavoid/cavoidform',
    'app.cavoid.cavoidlist': '/app/cavoid/cavoidlist',
    'app.cavoid.cavoidquery': '/app/cavoid/cavoidquery',
    
    // Changemanagement module
    'app.changemanagement': '/app/changemanagement',
    'app.changemanagement.cmactionhistory': '/app/changemanagement/cmactionhistory',
    'app.changemanagement.cmapprovals': '/app/changemanagement/cmapprovals',
    'app.changemanagement.cmclosure': '/app/changemanagement/cmclosure',
    'app.changemanagement.cmidentification': '/app/changemanagement/cmidentification',
    'app.changemanagement.cmlist': '/app/changemanagement/cmlist',
    'app.changemanagement.cmprocessing': '/app/changemanagement/cmprocessing',
    'app.changemanagement.cmtaskplan': '/app/changemanagement/cmtaskplan',
    
    // Charmanagement module
    'app.charmanagement': '/app/charmanagement',
    'app.charmanagement.charlist': '/app/charmanagement/charlist',
    'app.charmanagement.charmanagementformview': '/app/charmanagement/charmanagementformview',
    'app.charmanagement.charmanagementlist': '/app/charmanagement/charmanagementlist',
    'app.charmanagement.charmanagementquery': '/app/charmanagement/charmanagementquery',
    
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
    'app.chescalation': '/app/chescalation',
    'app.chescalation.chescalationquery': '/app/chescalation/chescalationquery',
    'app.chescalation.chescalationlist': '/app/chescalation/chescalationlist',
    'app.chescalation.chescalationformview': '/app/chescalation/chescalationformview',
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
    'app.codemaintenance': '/app/codemaintenance',
    'app.codemaintenance.action': '/app/codemaintenance/action',
    'app.codemaintenance.action.actionformview': '/app/codemaintenance/action/actionformview',
    'app.codemaintenance.action.actionlist': '/app/codemaintenance/action/actionlist',
    'app.codemaintenance.action.actionquery': '/app/codemaintenance/action/actionquery',
    'app.codemaintenance.allocationstatus': '/app/codemaintenance/allocationstatus',
    'app.codemaintenance.allocationstatus.allocationstatusformview': '/app/codemaintenance/allocationstatus/allocationstatusformview',
    'app.codemaintenance.allocationstatus.allocationstatuslist': '/app/codemaintenance/allocationstatus/allocationstatuslist',
    'app.codemaintenance.apprreject': '/app/codemaintenance/apprreject',
    'app.codemaintenance.apprreject.apprrejectformview': '/app/codemaintenance/apprreject/apprrejectformview',
    'app.codemaintenance.apprreject.apprrejectlist': '/app/codemaintenance/apprreject/apprrejectlist',
    'app.codemaintenance.apprreject.apprrejectquery': '/app/codemaintenance/apprreject/apprrejectquery',
    'app.codemaintenance.assetcategory': '/app/codemaintenance/assetcategory',
    'app.codemaintenance.assetcategory.assetcategoryformview': '/app/codemaintenance/assetcategory/assetcategoryformview',
    'app.codemaintenance.assetcategory.assetcategorylist': '/app/codemaintenance/assetcategory/assetcategorylist',
    'app.codemaintenance.assetcategory.assetcategoryquery': '/app/codemaintenance/assetcategory/assetcategoryquery',
    'app.codemaintenance.assetclassification': '/app/codemaintenance/assetclassification',
    'app.codemaintenance.assetclassification.assetclassificationformview': '/app/codemaintenance/assetclassification/assetclassificationformview',
    'app.codemaintenance.assetclassification.assetclassificationlist': '/app/codemaintenance/assetclassification/assetclassificationlist',
    'app.codemaintenance.assetclassification.assetclassificationquery': '/app/codemaintenance/assetclassification/assetclassificationquery',
    'app.codemaintenance.assetcriticalitycode': '/app/codemaintenance/assetcriticalitycode',
    'app.codemaintenance.assetcriticalitycode.assetcriticalitycodeformview': '/app/codemaintenance/assetcriticalitycode/assetcriticalitycodeformview',
    'app.codemaintenance.assetcriticalitycode.assetcriticalitycodelist': '/app/codemaintenance/assetcriticalitycode/assetcriticalitycodelist',
    'app.codemaintenance.assetcriticalitycode.assetcriticalitycodequery': '/app/codemaintenance/assetcriticalitycode/assetcriticalitycodequery',
    'app.codemaintenance.assetfamily': '/app/codemaintenance/assetfamily',
    'app.codemaintenance.assetfamily.assetfamilyformview': '/app/codemaintenance/assetfamily/assetfamilyformview',
    'app.codemaintenance.assetfamily.assetfamilylist': '/app/codemaintenance/assetfamily/assetfamilylist',
    'app.codemaintenance.assetfamily.assetfamilyquery': '/app/codemaintenance/assetfamily/assetfamilyquery',
    'app.codemaintenance.assetlimitation': '/app/codemaintenance/assetlimitation',
    'app.codemaintenance.assetlimitation.assetlimitationformview': '/app/codemaintenance/assetlimitation/assetlimitationformview',
    'app.codemaintenance.assetlimitation.assetlimitationlist': '/app/codemaintenance/assetlimitation/assetlimitationlist',
    'app.codemaintenance.assetlimitation.assetlimitationquery': '/app/codemaintenance/assetlimitation/assetlimitationquery',
    'app.codemaintenance.assetstatus': '/app/codemaintenance/assetstatus',
    'app.codemaintenance.assetstatus.assetstatusformview': '/app/codemaintenance/assetstatus/assetstatusformview',
    'app.codemaintenance.assetstatus.assetstatuslist': '/app/codemaintenance/assetstatus/assetstatuslist',
    'app.codemaintenance.assetstatus.assetstatusquery': '/app/codemaintenance/assetstatus/assetstatusquery',
    'app.codemaintenance.binlocation': '/app/codemaintenance/binlocation',
    'app.codemaintenance.binlocation.binlocationformview': '/app/codemaintenance/binlocation/binlocationformview',
    'app.codemaintenance.binlocation.binlocationlist': '/app/codemaintenance/binlocation/binlocationlist',
    'app.codemaintenance.binlocation.binlocationquery': '/app/codemaintenance/binlocation/binlocationquery',
    'app.codemaintenance.capabilitycode': '/app/codemaintenance/capabilitycode',
    'app.codemaintenance.capabilitycode.capabilitycodeformview': '/app/codemaintenance/capabilitycode/capabilitycodeformview',
    'app.codemaintenance.capabilitycode.capabilitycodelist': '/app/codemaintenance/capabilitycode/capabilitycodelist',
    'app.codemaintenance.capabilitycode.capabilitycodequery': '/app/codemaintenance/capabilitycode/capabilitycodequery',
    'app.codemaintenance.causecode': '/app/codemaintenance/causecode',
    'app.codemaintenance.causecode.causecodeformview': '/app/codemaintenance/causecode/causecodeformview',
    'app.codemaintenance.causecode.causecodelist': '/app/codemaintenance/causecode/causecodelist',
    'app.codemaintenance.causecode.causecodequery': '/app/codemaintenance/causecode/causecodequery',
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
    'app.codemaintenance.countrycode': '/app/codemaintenance/countrycode',
    'app.codemaintenance.countrycode.countrycodeformview': '/app/codemaintenance/countrycode/countrycodeformview',
    'app.codemaintenance.countrycode.countrycodelist': '/app/codemaintenance/countrycode/countrycodelist',
    'app.codemaintenance.countrycode.countrycodequery': '/app/codemaintenance/countrycode/countrycodequery',
    'app.codemaintenance.department': '/app/codemaintenance/department',
    'app.codemaintenance.department.departmentformview': '/app/codemaintenance/department/departmentformview',
    'app.codemaintenance.department.departmentlist': '/app/codemaintenance/department/departmentlist',
    'app.codemaintenance.department.departmentquery': '/app/codemaintenance/department/departmentquery',
    'app.codemaintenance.exportclassification': '/app/codemaintenance/exportclassification',
    'app.codemaintenance.exportclassification.exportclassificationformview': '/app/codemaintenance/exportclassification/exportclassificationformview',
    'app.codemaintenance.exportclassification.exportclassificationlist': '/app/codemaintenance/exportclassification/exportclassificationlist',
    'app.codemaintenance.exportclassification.exportclassificationquery': '/app/codemaintenance/exportclassification/exportclassificationquery',
    'app.codemaintenance.exportlicense': '/app/codemaintenance/exportlicense',
    'app.codemaintenance.exportlicense.exportlicensecountrycoderel': '/app/codemaintenance/exportlicense/exportlicensecountrycoderel',
    'app.codemaintenance.exportlicense.exportlicenseformview': '/app/codemaintenance/exportlicense/exportlicenseformview',
    'app.codemaintenance.exportlicense.exportlicenselist': '/app/codemaintenance/exportlicense/exportlicenselist',
    'app.codemaintenance.exportlicense.exportlicenseloginidrel': '/app/codemaintenance/exportlicense/exportlicenseloginidrel',
    'app.codemaintenance.exportlicense.exportlicensepartnumberrel': '/app/codemaintenance/exportlicense/exportlicensepartnumberrel',
    'app.codemaintenance.exportlicense.exportlicensequery': '/app/codemaintenance/exportlicense/exportlicensequery',
    'app.itemmaster': '/app/itemmaster',
    'app.itemmaster.itemmasterquery': '/app/itemmaster/itemmasterquery',
    'app.itemmaster.itemmasterlist': '/app/itemmaster/itemmasterlist',
    'app.itemmaster.itemmasterpartnumber': '/app/itemmaster/itemmasterpartnumber',
    'app.itemmaster.itemmastercontrol': '/app/itemmaster/itemmastercontrol',
    'app.itemmaster.itemmasteralternateparts': '/app/itemmaster/itemmasteralternateparts',
    'app.itemmaster.itemmasterintegration': '/app/itemmaster/itemmasterintegration',
    'app.itemmaster.itemmasteropportunitycount': '/app/itemmaster/itemmasteropportunitycount',
    'app.itemmaster.itemmasterrelatedsegments': '/app/itemmaster/itemmasterrelatedsegments',
    'app.itemmaster.itemmastersncontrol': '/app/itemmaster/itemmastersncontrol',
    'app.codemaintenance.cmlist': '/app/codemaintenance/cmlist',
    'app.codemaintenance.project.projectquery': '/app/codemaintenance/project/projectquery',
    'app.codemaintenance.potentialareasofimpact': '/app/codemaintenance/potentialareasofimpact',
    'app.codemaintenance.potentialareasofimpact.potentialareasofimpactformview': '/app/codemaintenance/potentialareasofimpact/potentialareasofimpactformview',
    'app.codemaintenance.potentialareasofimpact.potentialareasofimpactlist': '/app/codemaintenance/potentialareasofimpact/potentialareasofimpactlist',
    'app.codemaintenance.potentialareasofimpact.potentialareasofimpactquery': '/app/codemaintenance/potentialareasofimpact/potentialareasofimpactquery',
    'app.codemaintenance.qualitativeindicator': '/app/codemaintenance/qualitativeindicator',
    'app.codemaintenance.qualitativeindicator.qualitativeindicatorformview': '/app/codemaintenance/qualitativeindicator/qualitativeindicatorformview',
    'app.codemaintenance.qualitativeindicator.qualitativeindicatorlist': '/app/codemaintenance/qualitativeindicator/qualitativeindicatorlist',
    'app.codemaintenance.qualitativeindicator.qualitativeindicatorquery': '/app/codemaintenance/qualitativeindicator/qualitativeindicatorquery',
    'app.codemaintenance.recordlock': '/app/codemaintenance/recordlock',
    'app.codemaintenance.recordlock.recordlockformview': '/app/codemaintenance/recordlock/recordlockformview',
    'app.codemaintenance.recordlock.recordlocklist': '/app/codemaintenance/recordlock/recordlocklist',
    'app.codemaintenance.recordlock.recordlockquery': '/app/codemaintenance/recordlock/recordlockquery',
    'app.codemaintenance.reorderpoint': '/app/codemaintenance/reorderpoint',
    'app.codemaintenance.repair': '/app/codemaintenance/repair',
    'app.codemaintenance.repair.repairformview': '/app/codemaintenance/repair/repairformview',
    'app.codemaintenance.repair.repairlist': '/app/codemaintenance/repair/repairlist',
    'app.codemaintenance.repair.repairquery': '/app/codemaintenance/repair/repairquery',
    'app.codemaintenance.repairorder': '/app/codemaintenance/repairorder',
    'app.codemaintenance.repairorder.repairorderformview': '/app/codemaintenance/repairorder/repairorderformview',
    'app.codemaintenance.repairorder.repairorderlist': '/app/codemaintenance/repairorder/repairorderlist',
    'app.codemaintenance.repairorder.repairorderquery': '/app/codemaintenance/repairorder/repairorderquery',
    'app.codemaintenance.repairorder.repairorderworkorders': '/app/codemaintenance/repairorder/repairorderworkorders',
    'app.codemaintenance.sampleadjust': '/app/codemaintenance/sampleadjust',
    'app.codemaintenance.sampleadjust.sampleadjustformview': '/app/codemaintenance/sampleadjust/sampleadjustformview',
    'app.codemaintenance.sampleadjust.sampleadjustlist': '/app/codemaintenance/sampleadjust/sampleadjustlist',
    'app.codemaintenance.sampleadjust.sampleadjustquery': '/app/codemaintenance/sampleadjust/sampleadjustquery',
    'app.codemaintenance.samplemethod': '/app/codemaintenance/samplemethod',
    'app.codemaintenance.samplemethod.samplemethodformview': '/app/codemaintenance/samplemethod/samplemethodformview',
    'app.codemaintenance.samplemethod.samplemethodlist': '/app/codemaintenance/samplemethod/samplemethodlist',
    'app.codemaintenance.samplemethodtosamplesize': '/app/codemaintenance/samplemethodtosamplesize',
    'app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizeformview': '/app/codemaintenance/samplemethodtosamplesize/samplemethodtosamplesizeformview',
    'app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizelist': '/app/codemaintenance/samplemethodtosamplesize/samplemethodtosamplesizelist',
    'app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizequery': '/app/codemaintenance/samplemethodtosamplesize/samplemethodtosamplesizequery',
    'app.codemaintenance.sfeworkorderpriority': '/app/codemaintenance/sfeworkorderpriority',
    'app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityformview': '/app/codemaintenance/sfeworkorderpriority/sfeworkorderpriorityformview',
    'app.codemaintenance.sfeworkorderpriority.sfeworkorderprioritylist': '/app/codemaintenance/sfeworkorderpriority/sfeworkorderprioritylist',
    'app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityquery': '/app/codemaintenance/sfeworkorderpriority/sfeworkorderpriorityquery',
    'app.codemaintenance.sourcecode': '/app/codemaintenance/sourcecode',
    'app.codemaintenance.sourcecode.sourcecodeformview': '/app/codemaintenance/sourcecode/sourcecodeformview',
    'app.codemaintenance.sourcecode.sourcecodelist': '/app/codemaintenance/sourcecode/sourcecodelist',
    'app.codemaintenance.sourcecode.sourcecodequery': '/app/codemaintenance/sourcecode/sourcecodequery',
    'app.codemaintenance.customertype': '/app/codemaintenance/customertype',
    'app.codemaintenance.customertype.customertypeformview': '/app/codemaintenance/customertype/customertypeformview',
    'app.codemaintenance.customertype.customertypelist': '/app/codemaintenance/customertype/customertypelist',
    'app.codemaintenance.customertype.customertypequery': '/app/codemaintenance/customertype/customertypequery',
    'app.codemaintenance.environment': '/app/codemaintenance/environment',
    'app.codemaintenance.environment.environmentformview': '/app/codemaintenance/environment/environmentformview',
    'app.codemaintenance.environment.environmentlist': '/app/codemaintenance/environment/environmentlist',
    'app.codemaintenance.environment.environmentquery': '/app/codemaintenance/environment/environmentquery',
    'app.codemaintenance.eventlocation': '/app/codemaintenance/eventlocation',
    'app.codemaintenance.eventlocation.eventlocationformview': '/app/codemaintenance/eventlocation/eventlocationformview',
    'app.codemaintenance.eventlocation.eventlocationlist': '/app/codemaintenance/eventlocation/eventlocationlist',
    'app.codemaintenance.eventlocation.eventlocationquery': '/app/codemaintenance/eventlocation/eventlocationquery',
    'app.codemaintenance.manufacturersite': '/app/codemaintenance/manufacturersite',
    'app.codemaintenance.manufacturersite.manufacturersiteformview': '/app/codemaintenance/manufacturersite/manufacturersiteformview',
    'app.codemaintenance.manufacturersite.manufacturersitelist': '/app/codemaintenance/manufacturersite/manufacturersitelist',
    'app.codemaintenance.manufacturersite.manufacturersitequery': '/app/codemaintenance/manufacturersite/manufacturersitequery',
    'app.codemaintenance.costworktype': '/app/codemaintenance/costworktype',
    'app.codemaintenance.costworktype.costworktypeformview': '/app/codemaintenance/costworktype/costworktypeformview',
    'app.codemaintenance.costworktype.costworktypelist': '/app/codemaintenance/costworktype/costworktypelist',
    'app.codemaintenance.costworktype.costworktypequery': '/app/codemaintenance/costworktype/costworktypequery',
    'app.operationcode': '/app/code-maintenance/operationcode',
    'app.operationcode.operationcodequery': '/app/operationcode/operationcodequery',
    'app.operationcode.operationcodelist': '/app/operationcode/operationcodelist',
    'app.operationcode.operationcodedetails': '/app/operationcode/operationcodedetails',
    'app.operationcode.operationcustomdatacapture': '/app/operationcode/operationcustomdatacapture',
    'app.operationcode.operationcodeskilllevelrelation': '/app/operationcode/operationcodeskilllevelrelation',
    'app.operationcode.operationcodedefectrelation': '/app/operationcode/operationcodedefectrelation',
    'app.operationcode.operationcodeapprovals': '/app/operationcode/operationcodeapprovals',
    'app.codemaintenance.specificinstruction': '/app/codemaintenance/specificinstruction',
    'app.codemaintenance.specificinstruction.specificinstructiondetails': '/app/codemaintenance/specificinstruction/specificinstructiondetails',
    'app.codemaintenance.specificinstruction.specificinstructionlist': '/app/codemaintenance/specificinstruction/specificinstructionlist',
    'app.codemaintenance.specificinstruction.specificinstructionquery': '/app/codemaintenance/specificinstruction/specificinstructionquery',
    'app.codemaintenance.specificinstructionapprovals': '/app/codemaintenance/specificinstructionapprovals',
    'app.codemaintenance.standardclosure': '/app/codemaintenance/standardclosure',
    'app.codemaintenance.standardclosure.standardclosureformview': '/app/codemaintenance/standardclosure/standardclosureformview',
    'app.codemaintenance.standardclosure.standardclosurelist': '/app/codemaintenance/standardclosure/standardclosurelist',
    'app.codemaintenance.standardclosure.standardclosurequery': '/app/codemaintenance/standardclosure/standardclosurequery',
    'app.codemaintenance.standarddisposition': '/app/codemaintenance/standarddisposition',
    'app.codemaintenance.standarddisposition.standarddispositionformview': '/app/codemaintenance/standarddisposition/standarddispositionformview',
    'app.codemaintenance.standarddisposition.standarddispositionlist': '/app/codemaintenance/standarddisposition/standarddispositionlist',
    'app.codemaintenance.standarddisposition.standarddispositionquery': '/app/codemaintenance/standarddisposition/standarddispositionquery',
    'app.codemaintenance.standardtext': '/app/codemaintenance/standardtext',
    'app.codemaintenance.standardtext.standardtextformview': '/app/codemaintenance/standardtext/standardtextformview',
    'app.codemaintenance.standardtext.standardtextlist': '/app/codemaintenance/standardtext/standardtextlist',
    'app.codemaintenance.standardtext.standardtextquery': '/app/codemaintenance/standardtext/standardtextquery',
    'app.codemaintenance.stockroom': '/app/codemaintenance/stockroom',
    'app.codemaintenance.stockroom.stockroomformview': '/app/codemaintenance/stockroom/stockroomformview',
    'app.codemaintenance.stockroom.stockroomlist': '/app/codemaintenance/stockroom/stockroomlist',
    'app.codemaintenance.stockroom.stockroomquery': '/app/codemaintenance/stockroom/stockroomquery',
    'app.codemaintenance.stockroomlocation': '/app/codemaintenance/stockroomlocation',
    'app.codemaintenance.stockroomlocation.stockroomlocationformview': '/app/codemaintenance/stockroomlocation/stockroomlocationformview',
    'app.codemaintenance.stockroomlocation.stockroomlocationlist': '/app/codemaintenance/stockroomlocation/stockroomlocationlist',
    'app.codemaintenance.stockroomlocation.stockroomlocationquery': '/app/codemaintenance/stockroomlocation/stockroomlocationquery',
    'app.codemaintenance.subscriptionidentifier': '/app/codemaintenance/subscriptionidentifier',
    'app.codemaintenance.subscriptionidentifier.subscriptionidentifierformview': '/app/codemaintenance/subscriptionidentifier/subscriptionidentifierformview',
    'app.codemaintenance.subscriptionidentifier.subscriptionidentifierlist': '/app/codemaintenance/subscriptionidentifier/subscriptionidentifierlist',
    'app.codemaintenance.subscriptionidentifier.subscriptionidentifierquery': '/app/codemaintenance/subscriptionidentifier/subscriptionidentifierquery',
    'app.codemaintenance.supplierstatus': '/app/codemaintenance/supplierstatus',
    'app.codemaintenance.supplierstatus.supplierstatusformview': '/app/codemaintenance/supplierstatus/supplierstatusformview',
    'app.codemaintenance.supplierstatus.supplierstatuslist': '/app/codemaintenance/supplierstatus/supplierstatuslist',
    'app.codemaintenance.supplierstatus.supplierstatusquery': '/app/codemaintenance/supplierstatus/supplierstatusquery',
    'app.codemaintenance.suppliertype': '/app/codemaintenance/suppliertype',
    'app.codemaintenance.suppliertype.suppliertypeformview': '/app/codemaintenance/suppliertype/suppliertypeformview',
    'app.codemaintenance.suppliertype.suppliertypelist': '/app/codemaintenance/suppliertype/suppliertypelist',
    'app.codemaintenance.suppliertype.suppliertypequery': '/app/codemaintenance/suppliertype/suppliertypequery',
    'app.codemaintenance.surveyapproval': '/app/codemaintenance/surveyapproval',
    'app.codemaintenance.surveyapproval.surveyapprovalformview': '/app/codemaintenance/surveyapproval/surveyapprovalformview',
    'app.codemaintenance.surveyapproval.surveyapprovallist': '/app/codemaintenance/surveyapproval/surveyapprovallist',
    'app.codemaintenance.surveyapproval.surveyapprovalquery': '/app/codemaintenance/surveyapproval/surveyapprovalquery',
    'app.codemaintenance.taskcode': '/app/codemaintenance/taskcode',
    'app.codemaintenance.taskcode.taskcodeformview': '/app/codemaintenance/taskcode/taskcodeformview',
    'app.codemaintenance.taskcode.taskcodelist': '/app/codemaintenance/taskcode/taskcodelist',
    'app.codemaintenance.taskcode.taskcodequery': '/app/codemaintenance/taskcode/taskcodequery',
    'app.codemaintenance.titleoccupation': '/app/codemaintenance/titleoccupation',
    'app.codemaintenance.titleoccupation.titleoccupationdetails': '/app/codemaintenance/titleoccupation/titleoccupationdetails',
    'app.codemaintenance.titleoccupation.titleoccupationlist': '/app/codemaintenance/titleoccupation/titleoccupationlist',
    'app.codemaintenance.titleoccupation.titleoccupationquery': '/app/codemaintenance/titleoccupation/titleoccupationquery',
    'app.codemaintenance.tmroomsetup': '/app/codemaintenance/tmroomsetup',
    'app.codemaintenance.tmroomsetup.tmroomsetupformview': '/app/codemaintenance/tmroomsetup/tmroomsetupformview',
    'app.codemaintenance.tmroomsetup.tmroomsetuplist': '/app/codemaintenance/tmroomsetup/tmroomsetuplist',
    'app.codemaintenance.tmroomsetup.tmroomsetupquery': '/app/codemaintenance/tmroomsetup/tmroomsetupquery',
    'app.codemaintenance.tmskillclassification': '/app/codemaintenance/tmskillclassification',
    'app.codemaintenance.tmskillclassification.tmskillclassificationformview': '/app/codemaintenance/tmskillclassification/tmskillclassificationformview',
    'app.codemaintenance.tmskillclassification.tmskillclassificationlist': '/app/codemaintenance/tmskillclassification/tmskillclassificationlist',
    'app.codemaintenance.tmskillclassification.tmskillclassificationquery': '/app/codemaintenance/tmskillclassification/tmskillclassificationquery',
    'app.codemaintenance.tmsurveyfollowupfreq': '/app/codemaintenance/tmsurveyfollowupfreq',
    'app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqformview': '/app/codemaintenance/tmsurveyfollowupfreq/tmsurveyfollowupfreqformview',
    'app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqlist': '/app/codemaintenance/tmsurveyfollowupfreq/tmsurveyfollowupfreqlist',
    'app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqquery': '/app/codemaintenance/tmsurveyfollowupfreq/tmsurveyfollowupfreqquery',
    'app.codemaintenance.tmtrainingmethod': '/app/codemaintenance/tmtrainingmethod',
    'app.codemaintenance.tmtrainingmethod.tmtrainingmethodformview': '/app/codemaintenance/tmtrainingmethod/tmtrainingmethodformview',
    'app.codemaintenance.tmtrainingmethod.tmtrainingmethodlist': '/app/codemaintenance/tmtrainingmethod/tmtrainingmethodlist',
    'app.codemaintenance.tmtrainingmethod.tmtrainingmethodquery': '/app/codemaintenance/tmtrainingmethod/tmtrainingmethodquery',
    'app.codemaintenance.tmtrainingtype': '/app/codemaintenance/tmtrainingtype',
    'app.codemaintenance.tmtrainingtype.tmtrainingtypeformview': '/app/codemaintenance/tmtrainingtype/tmtrainingtypeformview',
    'app.codemaintenance.tmtrainingtype.tmtrainingtypelist': '/app/codemaintenance/tmtrainingtype/tmtrainingtypelist',
    'app.codemaintenance.tmtrainingtype.tmtrainingtypequery': '/app/codemaintenance/tmtrainingtype/tmtrainingtypequery',
    'app.codemaintenance.warehouse': '/app/codemaintenance/warehouse',
    'app.codemaintenance.warehouse.warehouseformview': '/app/codemaintenance/warehouse/warehouseformview',
    'app.codemaintenance.warehouse.warehouselist': '/app/codemaintenance/warehouse/warehouselist',
    'app.codemaintenance.warehouse.warehousepartnumber': '/app/codemaintenance/warehouse/warehousepartnumber',
    'app.codemaintenance.warehouse.warehousequery': '/app/codemaintenance/warehouse/warehousequery',
    'app.codemaintenance.workcenter': '/app/codemaintenance/workcenter',
    'app.codemaintenance.workcenter.workcenterformview': '/app/codemaintenance/workcenter/workcenterformview',
    'app.codemaintenance.workcenter.workcenterlist': '/app/codemaintenance/workcenter/workcenterlist',
    'app.codemaintenance.workcenter.workcenterquery': '/app/codemaintenance/workcenter/workcenterquery',
    'app.codemaintenance.workordertype': '/app/codemaintenance/workordertype',
    'app.codemaintenance.workordertype.workordertypeformview': '/app/codemaintenance/workordertype/workordertypeformview',
    'app.codemaintenance.workordertype.workordertypelist': '/app/codemaintenance/workordertype/workordertypelist',
    'app.codemaintenance.workordertype.workordertypequery': '/app/codemaintenance/workordertype/workordertypequery',
    'app.codemaintenance.workshift': '/app/codemaintenance/workshift',
    'app.codemaintenance.workshift.workshiftformview': '/app/codemaintenance/workshift/workshiftformview',
    'app.codemaintenance.workshift.workshiftlist': '/app/codemaintenance/workshift/workshiftlist',
    'app.codemaintenance.workshift.workshiftquery': '/app/codemaintenance/workshift/workshiftquery',
    
    // APQ Administration Code Maintenance mappings (under code-maintenance parent)
    'app.codemaintenance.mdcategorycode': '/app/codemaintenance/mdcategorycode',
    'app.codemaintenance.mdcategorycode.mdcategorycodequery': '/app/codemaintenance/mdcategorycode/mdcategorycodequery',
    'app.codemaintenance.mdtaskcode': '/app/codemaintenance/mdtaskcode',
    'app.codemaintenance.mdtaskcode.mdtaskcodequery': '/app/codemaintenance/mdtaskcode/mdtaskcodequery',
    'app.codemaintenance.mdtaskcode.mdtaskcodelist': '/app/codemaintenance/mdtaskcode/mdtaskcodelist',
    'app.codemaintenance.mdtaskcode.mdtaskcodeformview': '/app/codemaintenance/mdtaskcode/mdtaskcodeformview',

    // DM Department To Approval Relation (root level)
    'app.dmdepartmenttoapprovalrelation': '/app/dmdepartmenttoapprovalrelation',
    'app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationquery': '/app/dmdepartmenttoapprovalrelation/dmdepartmenttoapprovalrelationquery',
    'app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationlist': '/app/dmdepartmenttoapprovalrelation/dmdepartmenttoapprovalrelationlist',
    'app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationformview': '/app/dmdepartmenttoapprovalrelation/dmdepartmenttoapprovalrelationformview',

    // DM Escalation (root level)
    'app.dmescalation': '/app/dmescalation',
    'app.dmescalation.dmescalationquery': '/app/dmescalation/dmescalationquery',
    'app.dmescalation.dmescalationlist': '/app/dmescalation/dmescalationlist',
    'app.dmescalation.dmescalationformview': '/app/dmescalation/dmescalationformview',

    // DM Void Document (root level)
    'app.dmvoiddocument': '/app/dmvoiddocument',
    'app.dmvoiddocument.dmvoiddocumentquery': '/app/dmvoiddocument/dmvoiddocumentquery',
    'app.dmvoiddocument.dmvoiddocumentlist': '/app/dmvoiddocument/dmvoiddocumentlist',
    'app.dmvoiddocument.dmvoiddocumentform': '/app/dmvoiddocument/dmvoiddocumentform',

    // APQ Administration Task Plan Template (root level)
    'app.dmtaskplantemplate': '/app/dmtaskplantemplate',
    'app.dmtaskplantemplate.dmtaskplantemplatequery': '/app/dmtaskplantemplate/dmtaskplantemplatequery',
    'app.dmtaskplantemplate.dmtaskplantemplatelist': '/app/dmtaskplantemplate/dmtaskplantemplatelist',
    'app.dmtaskplantemplate.dmtaskplantemplateformview': '/app/dmtaskplantemplate/dmtaskplantemplateformview',
    
    // Complainthandling module
    'app.complainthandling': '/app/complainthandling',
    'app.complainthandling.chactionhistory': '/app/complainthandling/chactionhistory',
    'app.complainthandling.chadministration': '/app/complainthandling/chadministration',
    'app.complainthandling.chapprovals': '/app/complainthandling/chapprovals',
    'app.complainthandling.chcausecorrectiveaction': '/app/complainthandling/chcausecorrectiveaction',
    'app.complainthandling.chclosure': '/app/complainthandling/chclosure',
    'app.complainthandling.chevaluation': '/app/complainthandling/chevaluation',
    'app.complainthandling.chidentification': '/app/complainthandling/chidentification',
    'app.complainthandling.chlist': '/app/complainthandling/chlist',
    'app.complainthandling.chproductcomplaint': '/app/complainthandling/chproductcomplaint',
    
    // Configurationinterface module
    'app.configurationinterface': '/app/configurationinterface',
    'app.configurationinterface.agentlog': '/app/configurationinterface/agentlog',
    'app.configurationinterface.cilist': '/app/configurationinterface/cilist',
    'app.configurationinterface.hostmapping': '/app/configurationinterface/hostmapping',
    'app.configurationinterface.maintainence': '/app/configurationinterface/maintainence',
    'app.configurationinterface.options': '/app/configurationinterface/options',
    'app.configurationinterface.overwritesettings': '/app/configurationinterface/overwritesettings',
    'app.configurationinterface.schedule': '/app/configurationinterface/schedule',

    // Commoncalibration module
    'app.commoncalibration': '/app/commoncalibration',
    'app.commoncalibration.commoncalibrationdetail': '/app/commoncalibration/commoncalibrationdetail',
    'app.commoncalibration.commoncalibrationlist': '/app/commoncalibration/commoncalibrationlist',
    'app.commoncalibration.commoncalibrationquery': '/app/commoncalibration/commoncalibrationquery',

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
    'app.correctiveaction': '/app/correctiveaction',
    'app.correctiveaction.caactionhistory': '/app/correctiveaction/caactionhistory',
    'app.correctiveaction.caadministration': '/app/correctiveaction/caadministration',
    'app.correctiveaction.caapprovals': '/app/correctiveaction/caapprovals',
    'app.correctiveaction.cacausecorrectiveaction': '/app/correctiveaction/cacausecorrectiveaction',
    'app.correctiveaction.caclosure': '/app/correctiveaction/caclosure',
    'app.correctiveaction.cadiscrepancy': '/app/correctiveaction/cadiscrepancy',
    'app.correctiveaction.cafollowup': '/app/correctiveaction/cafollowup',
    'app.correctiveaction.caidentification': '/app/correctiveaction/caidentification',
    'app.correctiveaction.calist': '/app/correctiveaction/calist',
    'app.correctiveaction.cataskplan': '/app/correctiveaction/cataskplan',
    
    // Dashboard module
    'app.dashboard': '/app/dashboard',
    
    // DashboardchartWizard module
    'app.dashboardchartWizard': '/app/dashboardchartwizard',
    
    // DashboarddataManager module
    'app.dashboarddataManager': '/app/dashboarddatamanager',

    // DataSegment module
    'app.datasegment': '/app/datasegment',
    'app.datasegment.datasegmentquery': '/app/datasegment/datasegmentquery',
    'app.datasegment.datasegmentlist': '/app/datasegment/datasegmentlist',
    'app.datasegment.datasegmentdetail': '/app/datasegment/datasegmentdetail',

    // Datasegmentexport module
    'app.datasegmentexport': '/app/datasegmentexport',
    'app.datasegmentexport.datasegmentexportlist': '/app/datasegmentexport/datasegmentexportlist',
    'app.datasegmentexport.dselist': '/app/datasegmentexport/dselist',
    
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
    'app.documentmanagement': '/app/documentmanagement',
    'app.documentmanagement.dmprocess': '/app/documentmanagement/dmprocess',
    'app.documentmanagement.dmprocess.dmactionhistory': '/app/documentmanagement/dmprocess/dmactionhistory',
    'app.documentmanagement.dmprocess.dmapprovals': '/app/documentmanagement/dmprocess/dmapprovals',
    'app.documentmanagement.dmprocess.dmevaluation': '/app/documentmanagement/dmprocess/dmevaluation',
    'app.documentmanagement.dmprocess.dmevaluation.dmassociatedchilddocument': '/app/documentmanagement/dmprocess/dmevaluation/dmassociatedchilddocument',
    'app.documentmanagement.dmprocess.dmevaluation.dmassociatedcustomers': '/app/documentmanagement/dmprocess/dmevaluation/dmassociatedcustomers',
    'app.documentmanagement.dmprocess.dmevaluation.dmassociatedpartnumbers': '/app/documentmanagement/dmprocess/dmevaluation/dmassociatedpartnumbers',
    'app.documentmanagement.dmprocess.dmevaluation.dmassociatedsuppliers': '/app/documentmanagement/dmprocess/dmevaluation/dmassociatedsuppliers',
    'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument': '/app/documentmanagement/dmprocess/dmevaluation/dmparentdocument',
    'app.documentmanagement.dmprocess.dmevaluation.dmsecondarydocument': '/app/documentmanagement/dmprocess/dmevaluation/dmsecondarydocument',
    'app.documentmanagement.dmprocess.dmlist': '/app/documentmanagement/dmprocess/dmlist',
    'app.documentmanagement.dmprocess.dmrelease': '/app/documentmanagement/dmprocess/dmrelease',
    'app.documentmanagement.dmprocess.dmreleaseddocument': '/app/documentmanagement/dmprocess/dmreleaseddocument',
    'app.documentmanagement.dmprocess.dmtaskplan': '/app/documentmanagement/dmprocess/dmtaskplan',
    'app.documentmanagement.dmprocess.dmwhereused': '/app/documentmanagement/dmprocess/dmwhereused',
    'app.documentmanagement.sessionvariables': '/app/documentmanagement/sessionvariables',
    
    // Documentviewer module
    'app.documentviewer': '/app/documentviewer',
    'app.documentviewer.documentviewerlist': '/app/documentviewer/documentviewerlist',
    'app.documentviewer.documentviewerquery': '/app/documentviewer/documentviewerquery',
    'app.documentviewer.dvquery': '/app/documentviewer/query',
    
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
    'app.fai.failist': '/app/fai/failist',
    'app.fai.faiquery': '/app/fai/faiquery',
    
    // Failuremodeeffects module
    'app.failuremodeeffects': '/app/failuremodeeffects',
    'app.failuremodeeffects.fmeactionhistory': '/app/failuremodeeffects/fmeactionhistory',
    'app.failuremodeeffects.fmeapprovals': '/app/failuremodeeffects/fmeapprovals',
    'app.failuremodeeffects.fmeclosure': '/app/failuremodeeffects/fmeclosure',
    'app.failuremodeeffects.fmeidentification': '/app/failuremodeeffects/fmeidentification',
    'app.failuremodeeffects.fmelist': '/app/failuremodeeffects/fmelist',
    'app.failuremodeeffects.fmeprocessing': '/app/failuremodeeffects/fmeprocessing',
    'app.failuremodeeffects.fmetaskplan': '/app/failuremodeeffects/fmetaskplan',
    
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
    'app.gagetool': '/app/gagetool',
    'app.gagetool.gtlist': '/app/gagetool/gtlist',
    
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

    // Gtescalation module
    'app.gtescalation': '/app/gtescalation',
    'app.gtescalation.gtescalationquery': '/app/gtescalation/gtescalationquery',
    'app.gtescalation.gtescalationlist': '/app/gtescalation/gtescalationlist',
    'app.gtescalation.formview': '/app/gtescalation/formview',

    // Gtnotificationtemplate module
    'app.gtnotificationtemplate': '/app/gtnotificationtemplate',
    
    // Gtprocess module
    'app.gtprocess': '/app/gtprocess',
    'app.gtprocess.gtprocesscaliresults': '/app/gtprocess/gtprocesscaliresults',
    'app.gtprocess.gtprocessident': '/app/gtprocess/gtprocessident',
    'app.gtprocess.gtprocesslist': '/app/gtprocess/gtprocesslist',
    'app.gtprocess.gtprocesspmresult': '/app/gtprocess/gtprocesspmresult',
    'app.gtprocess.gtprocesspmresults': '/app/gtprocess/gtprocesspmresults',
    'app.gtprocess.gtprocesstoolcriteria': '/app/gtprocess/gtprocesstoolcriteria',
    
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
    'app.inventorymaster': '/app/inventorymaster',
    'app.inventorymaster.inventory': '/app/inventorymaster/inventory',
    'app.inventorymaster.inventorymasterlist': '/app/inventorymaster/inventorymasterlist',
    
    // Ipcommoditytocommonrelation module
    'app.ipcommoditytocommonrelation': '/app/ipcommoditytocommonrelation',
    'app.ipcommoditytocommonrelation.commoditytocommoncriteria': '/app/ipcommoditytocommonrelation/commoditytocommoncriteria',
    'app.ipcommoditytocommonrelation.commoditytocommonlist': '/app/ipcommoditytocommonrelation/commoditytocommonlist',
    'app.ipcommoditytocommonrelation.commoditytocommonquery': '/app/ipcommoditytocommonrelation/commoditytocommonquery',
    'app.ipcommoditytocommonrelation.ipccrlist': '/app/ipcommoditytocommonrelation/ipccrlist',
    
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
    'app.ipinspect': '/app/ipinspect',
    'app.ipinspect.ipinspectcreateui': '/app/ipinspect/ipinspectcreateui',
    'app.ipinspect.ipinspectident': '/app/ipinspect/ipinspectident',
    'app.ipinspect.ipinspectinspect': '/app/ipinspect/ipinspectinspect',
    'app.ipinspect.ipinspectlist': '/app/ipinspect/ipinspectlist',
    'app.ipinspect.ipinspectresult': '/app/ipinspect/ipinspectresult',
    'app.ipinspect.iptypelist': '/app/ipinspect/iptypelist',
    
    // Ipinspectadministration module
    'app.ipinspectadministration': '/app/ipinspectadministration',
    'app.ipinspectadministration.ipglobalparams': '/app/ipinspectadministration/globalparams',
    'app.ipinspectadministration.ipglobalparams.history': '/app/ipinspectadministration/globalparams/history',
    'app.ipinspectadministration.ipglobalparams.activation': '/app/ipinspectadministration/globalparams/activation',
    'app.ipinspectadministration.ipglobalparams.autosampling': '/app/ipinspectadministration/globalparams/autosampling',
    'app.ipinspectadministration.ipglobalparams.validation': '/app/ipinspectadministration/globalparams/validation',
    'app.ipinspectadministration.ipglobalparams.criteria': '/app/ipinspectadministration/globalparams/criteria',
    'app.ipinspectadministration.ipglobalparams.default': '/app/ipinspectadministration/globalparams/default',
    'app.ipinspectadministration.ipglobalparams.comments': '/app/ipinspectadministration/globalparams/comments',
    'app.ipinspectadministration.ipmain': '/app/ipinspectadministration/main',
    'app.ipinspectadministration.ipskiplot': '/app/ipinspectadministration/skiplot',
    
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
    'app.locationtoworkCenterrelation': '/app/locationtoworkcenterrelation',
    'app.locationtoworkCenterrelation.locationtoworkCenterrelationlist': '/app/locationtoworkcenterrelation/locationtoworkcenterrelationlist',
    'app.locationtoworkCenterrelation.locationtoworkCenterrelationquery': '/app/locationtoworkcenterrelation/locationtoworkcenterrelationquery',
    'app.locationtoworkCenterrelation.locationtoworkCenterrelationresult': '/app/locationtoworkcenterrelation/locationtoworkcenterrelationresult',
    
    // Logevents module
    'app.logevents': '/app/logevents',
    'app.logevents.logeventslist': '/app/logevents/logeventslist',
    'app.logevents.logeventslogevent': '/app/logevents/logeventslogevent',
    'app.logevents.logeventsquery': '/app/logevents/logeventsquery',
    'app.logevents.logeventsviewevent': '/app/logevents/logeventsviewevent',
    
    // Logged In Users module
    'app.loggedinusers': '/app/accesscontrol/loggedinusers',
    'app.loggedinusers.loggedinuserslist': '/app/accesscontrol/loggedinusers/loggedinuserslist',
    'app.loggedinusers.loggedinuserschart': '/app/accesscontrol/loggedinusers/loggedinuserschart',

    // Massdocreassignment module
    'app.massdocreassignment': '/app/accesscontrol/massdocreassignment',
    'app.massdocreassignment.massdocreassignmentformview': '/app/accesscontrol/massdocreassignment/massdocreassignmentformview',
    'app.massdocreassignment.massdocreassignmentlist': '/app/accesscontrol/massdocreassignment/massdocreassignmentlist',
    'app.massdocreassignment.massdocreassignmentquery': '/app/accesscontrol/massdocreassignment/massdocreassignmentquery',
    
    // Masterdata module
    'app.masterdata': '/app/masterdata',
    'app.masterdata.mdlist': '/app/masterdata/mdlist',
    'app.masterdata.mdmanufacturingplan': '/app/masterdata/mdmanufacturingplan',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanapproval': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanapproval',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanformview',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanlist',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeapprovals': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodeapprovals',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedatacapture': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedatacapture',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedefectcoderelation': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedefectcoderelation',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedetails',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodequery',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeskilllevelrelation': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodeskilllevelrelation',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingapprovals': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingapprovals',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingopstep': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingopstep',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingroute': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingroute',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mdmanufacturingplanspecificsnstructionapprovals': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mdmanufacturingplanspecificsnstructionapprovals',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructiondetails',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist',
    'app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionquery': '/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionquery',
    'app.masterdata.mdrouting': '/app/masterdata/mdrouting',
    'app.masterdata.mdrouting.mdroutinglist': '/app/masterdata/mdrouting/mdroutinglist',
    'app.masterdata.mdrouting.mdroutingopstep': '/app/masterdata/mdrouting/mdroutingopstep',
    'app.masterdata.mdrouting.mdroutingquery': '/app/masterdata/mdrouting/mdroutingquery',
    'app.masterdata.mdrouting.mdroutingroute': '/app/masterdata/mdrouting/mdroutingroute',
    'app.masterdata.mdworkorder': '/app/masterdata/mdworkorder',
    'app.masterdata.mdworkorder.mdworkorderapprovals': '/app/masterdata/mdworkorder/mdworkorderapprovals',
    'app.masterdata.mdworkorder.wobom': '/app/masterdata/mdworkorder/wobom',
    'app.masterdata.mdworkorder.wolist': '/app/masterdata/mdworkorder/wolist',
    'app.masterdata.mdworkorder.wonotes': '/app/masterdata/mdworkorder/wonotes',
    'app.masterdata.mdworkorder.woopsteprel': '/app/masterdata/mdworkorder/woopsteprel',
    'app.masterdata.mdworkorder.wopicklist': '/app/masterdata/mdworkorder/wopicklist',
    'app.masterdata.mdworkorder.wopriority': '/app/masterdata/mdworkorder/wopriority',
    'app.masterdata.mdworkorder.woquery': '/app/masterdata/mdworkorder/woquery',
    'app.masterdata.mdworkorder.workorder': '/app/masterdata/mdworkorder/workorder',
    'app.masterdata.mdworkorder.woserialnumbers': '/app/masterdata/mdworkorder/woserialnumbers',
    'app.masterdata.planningtype': '/app/masterdata/planningtype',
    'app.masterdata.planningtype.planningtypeformview': '/app/masterdata/planningtype/planningtypeformview',
    'app.masterdata.planningtype.planningtypelist': '/app/masterdata/planningtype/planningtypelist',
    'app.masterdata.planningtype.planningtypequery': '/app/masterdata/planningtype/planningtypequery',
    'app.masterdata.projecttoplanapprovalrelation': '/app/masterdata/projecttoplanapprovalrelation',
    'app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationformview': '/app/masterdata/projecttoplanapprovalrelation/projecttoplanapprovalrelationformview',
    'app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationlist': '/app/masterdata/projecttoplanapprovalrelation/projecttoplanapprovalrelationlist',
    'app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationquery': '/app/masterdata/projecttoplanapprovalrelation/projecttoplanapprovalrelationquery',
    
    // Materialallocation module
    'app.materialallocation': '/app/materialallocation',
    
    // Mdriskassessmentlevel module
    'app.mdriskassessmentlevel': '/app/mdriskassessmentlevel',
    'app.mdriskassessmentlevel.mdriskassessmentlevelformview': '/app/mdriskassessmentlevel/mdriskassessmentlevelformview',
    'app.mdriskassessmentlevel.mdriskassessmentlevellist': '/app/mdriskassessmentlevel/mdriskassessmentlevellist',
    'app.mdriskassessmentlevel.mdriskassessmentlevelquery': '/app/mdriskassessmentlevel/mdriskassessmentlevelquery',
    
    // Motd module
    'app.motd': '/app/accesscontrol/motd',
    'app.motd.motddetail': '/app/accesscontrol/motd/motddetail',
    'app.motd.motdlist': '/app/accesscontrol/motd/motdlist',
    'app.motd.motdquery': '/app/accesscontrol/motd/motdquery',
    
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
    'app.nctypesetup.nctypesetupnctypelist': '/app/nctypesetup/nctypelist',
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
    'app.ncvoid': '/app/ncvoid',
    'app.ncvoid.ncvoidform': '/app/ncvoid/ncvoidform',
    'app.ncvoid.ncvoidlist': '/app/ncvoid/ncvoidlist',
    'app.ncvoid.ncvoidquery': '/app/ncvoid/ncvoidquery',
    
    // Nonconformance module
    'app.nonconformance': '/app/nonconformance',
    'app.nonconformance.ncactionhistory': '/app/nonconformance/ncactionhistory',
    'app.nonconformance.ncadministration': '/app/nonconformance/ncadministration',
    'app.nonconformance.ncapprovals': '/app/nonconformance/ncapprovals',
    'app.nonconformance.nccausecorrectiveaction': '/app/nonconformance/nccausecorrectiveaction',
    'app.nonconformance.ncclosure': '/app/nonconformance/ncclosure',
    'app.nonconformance.ncdiscrepancy': '/app/nonconformance/ncdiscrepancy',
    'app.nonconformance.ncdisposition': '/app/nonconformance/ncdisposition',
    'app.nonconformance.ncidentification': '/app/nonconformance/ncidentification',
    'app.nonconformance.nclist': '/app/nonconformance/nclist',
    'app.nonconformance.nctaskplan': '/app/nonconformance/nctaskplan',
    
    // Operationtocommonrelation module
    'app.operationtocommonrelation': '/app/operationtocommonrelation',
    'app.operationtocommonrelation.ocrlist': '/app/operationtocommonrelation/ocrlist',
    'app.operationtocommonrelation.operationtocommoncriteria': '/app/operationtocommonrelation/operationtocommoncriteria',
    'app.operationtocommonrelation.operationtocommonlist': '/app/operationtocommonrelation/operationtocommonlist',
    'app.operationtocommonrelation.operationtocommonquery': '/app/operationtocommonrelation/operationtocommonquery',
    
    // Partgrouptocommonrelation module
    'app.partgrouptocommonrelation': '/app/partgrouptocommonrelation',
    'app.partgrouptocommonrelation.partgrouptocommoncriteria': '/app/partgrouptocommonrelation/partgrouptocommoncriteria',
    'app.partgrouptocommonrelation.partgrouptocommonlist': '/app/partgrouptocommonrelation/partgrouptocommonlist',
    'app.partgrouptocommonrelation.partgrouptocommonquery': '/app/partgrouptocommonrelation/partgrouptocommonquery',
    'app.partgrouptocommonrelation.pcrlist': '/app/partgrouptocommonrelation/pcrlist',
    
    // Planningapprovaltype module
    'app.planningapprovaltype': '/app/planningapprovaltype',
    'app.planningapprovaltype.planningapprovaltypeformview': '/app/planningapprovaltype/planningapprovaltypeformview',
    'app.planningapprovaltype.planningapprovaltypelist': '/app/planningapprovaltype/planningapprovaltypelist',
    'app.planningapprovaltype.planningapprovaltypequery': '/app/planningapprovaltype/planningapprovaltypequery',
    
    // Processmonthlyresults module
    'app.processmonthlyresults': '/app/processmonthlyresults',
    'app.processmonthlyresults.onemonth': '/app/processmonthlyresults/onemonth',
    'app.processmonthlyresults.pmrcorrectiveaction': '/app/processmonthlyresults/pmrcorrectiveaction',
    'app.processmonthlyresults.pmrlist': '/app/processmonthlyresults/pmrlist',
    'app.processmonthlyresults.pmrnonconformance': '/app/processmonthlyresults/pmrnonconformance',
    'app.processmonthlyresults.podelivery': '/app/processmonthlyresults/podelivery',
    'app.processmonthlyresults.qualitative': '/app/processmonthlyresults/qualitative',
    'app.processmonthlyresults.receivingdelivery': '/app/processmonthlyresults/receivingdelivery',
    'app.processmonthlyresults.receivingquality': '/app/processmonthlyresults/receivingquality',
    'app.processmonthlyresults.sixmonth': '/app/processmonthlyresults/sixmonth',
    'app.processmonthlyresults.threemonth': '/app/processmonthlyresults/threemonth',
    'app.processmonthlyresults.twelvemonth': '/app/processmonthlyresults/twelvemonth',
    
    // Processtocommonrelation module
    'app.processtocommonrelation': '/app/processtocommonrelation',
    'app.processtocommonrelation.processlist': '/app/processtocommonrelation/processlist',
    'app.processtocommonrelation.processtocommoncriteria': '/app/processtocommonrelation/processtocommoncriteria',
    'app.processtocommonrelation.processtocommonrelationlist': '/app/processtocommonrelation/processtocommonrelationlist',
    'app.processtocommonrelation.processtocommonrelationquery': '/app/processtocommonrelation/processtocommonrelationquery',
    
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
    'app.receivinginspection': '/app/receivinginspection',
    'app.receivinginspection.nontraceableresult': '/app/receivinginspection/nontraceableresult',
    'app.receivinginspection.receivinginspectioncriteria': '/app/receivinginspection/receivinginspectioncriteria',
    'app.receivinginspection.receivinginspectionidentification': '/app/receivinginspection/receivinginspectionidentification',
    'app.receivinginspection.receivinginspectionlist': '/app/receivinginspection/receivinginspectionlist',
    'app.receivinginspection.traceableresult': '/app/receivinginspection/traceableresult',
    
    // Recordtoolusage module
    'app.recordtoolusage': '/app/recordtoolusage',
    
    // Riadministration module
    'app.riadministration': '/app/riadministration',
    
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
    'app.rimaintenance': '/app/rimaintenance',
    'app.rimaintenance.rimaintenanceclausecode': '/app/rimaintenance/rimaintenanceclausecode',
    'app.rimaintenance.rimaintenancedatedetail': '/app/rimaintenance/rimaintenancedatedetail',
    'app.rimaintenance.rimaintenanceidentification': '/app/rimaintenance/rimaintenanceidentification',
    'app.rimaintenance.rimaintenancelist': '/app/rimaintenance/rimaintenancelist',
    'app.rimaintenance.rimaintenancetraceablecodes': '/app/rimaintenance/rimaintenancetraceablecodes',
    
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
    'app.riskmanagement': '/app/riskmanagement',
    'app.riskmanagement.rskactionhistory': '/app/riskmanagement/rskactionhistory',
    'app.riskmanagement.rskapprovals': '/app/riskmanagement/rskapprovals',
    'app.riskmanagement.rskclosure': '/app/riskmanagement/rskclosure',
    'app.riskmanagement.rskidentification': '/app/riskmanagement/rskidentification',
    'app.riskmanagement.rsklist': '/app/riskmanagement/rsklist',
    'app.riskmanagement.rskprocessing': '/app/riskmanagement/rskprocessing',
    'app.riskmanagement.rsktaskplan': '/app/riskmanagement/rsktaskplan',
    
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
    'app.rskNotificationTemplate': '/app/rsknotificationtemplate',
    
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
    'app.serialassign': '/app/serialassign',
    'app.serialassign.serialassignlist': '/app/serialassign/serialassignlist',
    
    // Serializedtestinspection module
    'app.serializedtestinspection': '/app/serializedtestinspection',
    
    // Serialnumassignments module
    'app.serialnumassignments': '/app/serialnumassignments',
    'app.serialnumassignments.serialnumassignmentsformview': '/app/serialnumassignments/serialnumassignmentsformview',
    'app.serialnumassignments.serialnumassignmentslist': '/app/serialnumassignments/serialnumassignmentslist',
    'app.serialnumassignments.serialnumassignmentsquery': '/app/serialnumassignments/serialnumassignmentsquery',
    'app.serialnumassignments.serialnumassignmentstransactions': '/app/serialnumassignments/serialnumassignmentstransactions',
    
    // Sfedashboard module
    'app.sfedashboard': '/app/sfedashboard',
    'app.sfedashboard.sfeboardlist': '/app/sfedashboard/sfeboardlist',
    
    // Shopfloorexecution module
    'app.shopfloorexecution': '/app/shopfloorexecution',
    'app.shopfloorexecution.sfedetails': '/app/shopfloorexecution/sfedetails',
    'app.shopfloorexecution.sfeinstructions': '/app/shopfloorexecution/sfeinstructions',
    'app.shopfloorexecution.sfeipinspect': '/app/shopfloorexecution/sfeipinspect',
    'app.shopfloorexecution.sfeipinspect.sfeipinspectident': '/app/shopfloorexecution/sfeipinspect/sfeipinspectident',
    'app.shopfloorexecution.sfeipinspect.sfeipinspectinspect': '/app/shopfloorexecution/sfeipinspect/sfeipinspectinspect',
    'app.shopfloorexecution.sfeipinspect.sfeipinspectlist': '/app/shopfloorexecution/sfeipinspect/sfeipinspectlist',
    'app.shopfloorexecution.sfeipinspect.sfeipinspectresult': '/app/shopfloorexecution/sfeipinspect/sfeipinspectresult',
    'app.shopfloorexecution.sfelist': '/app/shopfloorexecution/sfelist',
    'app.shopfloorexecution.sfenonconformance': '/app/shopfloorexecution/sfenonconformance',
    'app.shopfloorexecution.sfenonconformance.sfencactionhistory': '/app/shopfloorexecution/sfenonconformance/sfencactionhistory',
    'app.shopfloorexecution.sfenonconformance.sfencapprovals': '/app/shopfloorexecution/sfenonconformance/sfencapprovals',
    'app.shopfloorexecution.sfenonconformance.sfenccausecorrectiveaction': '/app/shopfloorexecution/sfenonconformance/sfenccausecorrectiveaction',
    'app.shopfloorexecution.sfenonconformance.sfencclosure': '/app/shopfloorexecution/sfenonconformance/sfencclosure',
    'app.shopfloorexecution.sfenonconformance.sfencdiscrepancy': '/app/shopfloorexecution/sfenonconformance/sfencdiscrepancy',
    'app.shopfloorexecution.sfenonconformance.sfencdisposition': '/app/shopfloorexecution/sfenonconformance/sfencdisposition',
    'app.shopfloorexecution.sfenonconformance.sfencidentification': '/app/shopfloorexecution/sfenonconformance/sfencidentification',
    'app.shopfloorexecution.sfenonconformance.sfenclist': '/app/shopfloorexecution/sfenonconformance/sfenclist',
    'app.shopfloorexecution.sfenonconformance.sfenctaskplan': '/app/shopfloorexecution/sfenonconformance/sfenctaskplan',
    'app.shopfloorexecution.sfenonconformance.sfenctypelist': '/app/shopfloorexecution/sfenonconformance/sfenctypelist',
    'app.shopfloorexecution.sfeoperations': '/app/shopfloorexecution/sfeoperations',
    'app.shopfloorexecution.sfeorderstatus': '/app/shopfloorexecution/sfeorderstatus',
    'app.shopfloorexecution.sfetestinspect': '/app/shopfloorexecution/sfetestinspect',
    'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate': '/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate',
    'app.shopfloorexecution.sfetestinspect.sfetestinspectlist': '/app/shopfloorexecution/sfetestinspect/sfetestinspectlist',
    'app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate': '/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate',
    'app.shopfloorexecution.sfetraceableconfiguration': '/app/shopfloorexecution/sfetraceableconfiguration',
    'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval': '/app/shopfloorexecution/sfetraceableconfiguration/sfedeviceapproval',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetclist': '/app/shopfloorexecution/sfetraceableconfiguration/sfetclist',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureconfig': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureconfig',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturedm': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindenturedm',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureip': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureip',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturenc': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindenturenc',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureri': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureri',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturerouting': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindenturerouting',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureti': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmanageindenture/sfetcmanageindentureti',
    'app.shopfloorexecution.sfetraceableconfiguration.sfetcmassdataentry': '/app/shopfloorexecution/sfetraceableconfiguration/sfetcmassdataentry',
    'app.shopfloorexecution.sfetransactions': '/app/shopfloorexecution/sfetransactions',
    'app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionsformview': '/app/shopfloorexecution/sfetransactions/sfetraceableelementtransactionsformview',
    'app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionslist': '/app/shopfloorexecution/sfetransactions/sfetraceableelementtransactionslist',
    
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
    'app.snreports': '/app/snreports',
    'app.snreports.mtbfreporting': '/app/snreports/mtbfreporting',
    'app.snreports.snreportslist': '/app/snreports/snreportslist',
    
    // Sourceinspection module
    'app.sourceinspection': '/app/sourceinspection',
    'app.sourceinspection.sourceidentification': '/app/sourceinspection/sourceidentification',
    'app.sourceinspection.sourceinspeectionlist': '/app/sourceinspection/sourceinspeectionlist',
    'app.sourceinspection.sourcelist': '/app/sourceinspection/sourcelist',
    'app.sourceinspection.sourcenccriteriaselect': '/app/sourceinspection/sourcenccriteriaselect',
    'app.sourceinspection.sourceresults': '/app/sourceinspection/sourceresults',
    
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
    'app.statisticalprocesscontrol': '/app/statisticalprocesscontrol',
    'app.statisticalprocesscontrol.spclist': '/app/statisticalprocesscontrol/spclist',
    'app.statisticalprocesscontrol.spcparameters': '/app/statisticalprocesscontrol/spcparameters',
    'app.statisticalprocesscontrol.spcparameters.spcparameterscomments': '/app/statisticalprocesscontrol/spcparameters/spcparameterscomments',
    'app.statisticalprocesscontrol.spcparameters.spcparameterscontrol': '/app/statisticalprocesscontrol/spcparameters/spcparameterscontrol',
    'app.statisticalprocesscontrol.spcparameters.spcparametersgeneral': '/app/statisticalprocesscontrol/spcparameters/spcparametersgeneral',
    'app.statisticalprocesscontrol.spcparameters.spcparametersrevisionhistory': '/app/statisticalprocesscontrol/spcparameters/spcparametersrevisionhistory',
    'app.statisticalprocesscontrol.spcpastresults': '/app/statisticalprocesscontrol/spcpastresults',
    'app.statisticalprocesscontrol.spcpastresults.spcpastresultsdetails': '/app/statisticalprocesscontrol/spcpastresults/spcpastresultsdetails',
    'app.statisticalprocesscontrol.spcpastresults.spcpastresultslist': '/app/statisticalprocesscontrol/spcpastresults/spcpastresultslist',
    'app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery': '/app/statisticalprocesscontrol/spcpastresults/spcpastresultsquery',
    
    // Suppliercategory module
    'app.suppliercategory': '/app/suppliercategory',
    'app.suppliercategory.suppliercat': '/app/suppliercategory/suppliercat',
    'app.suppliercategory.suppliercategoryuiconfig': '/app/suppliercategory/suppliercategoryuiconfig',
    'app.suppliercategory.suppliercategoryuiconfig.address': '/app/suppliercategory/suppliercategoryuiconfig/address',
    'app.suppliercategory.suppliercategoryuiconfig.currentrating': '/app/suppliercategory/suppliercategoryuiconfig/currentrating',
    'app.suppliercategory.suppliercategoryuiconfig.general': '/app/suppliercategory/suppliercategoryuiconfig/general',
    'app.suppliercategory.suppliercategoryuiconfig.reportsetup': '/app/suppliercategory/suppliercategoryuiconfig/reportsetup',
    'app.suppliercategory.suppliercategoryuiconfig.surveyresults': '/app/suppliercategory/suppliercategoryuiconfig/surveyresults',
    
    // Suppliermanagement module
    'app.suppliermanagement': '/app/suppliermanagement',
    'app.suppliermanagement.bidcalculator': '/app/suppliermanagement/bidcalculator',
    'app.suppliermanagement.letterdistribution': '/app/suppliermanagement/letterdistribution',
    'app.suppliermanagement.letterdistribution.letterdistributionformview': '/app/suppliermanagement/letterdistribution/letterdistributionformview',
    'app.suppliermanagement.letterdistribution.letterdistributionlist': '/app/suppliermanagement/letterdistribution/letterdistributionlist',
    'app.suppliermanagement.letterdistribution.letterdistributionquery': '/app/suppliermanagement/letterdistribution/letterdistributionquery',
    'app.suppliermanagement.purchasingdetail': '/app/suppliermanagement/purchasingdetail',
    'app.suppliermanagement.purchasingdetail.gridview': '/app/suppliermanagement/purchasingdetail/gridview',
    'app.suppliermanagement.purchasingdetail.poline': '/app/suppliermanagement/purchasingdetail/poline',
    'app.suppliermanagement.purchasingdetail.querybuild': '/app/suppliermanagement/purchasingdetail/querybuild',
    'app.suppliermanagement.purchasingdetail.receipts': '/app/suppliermanagement/purchasingdetail/receipts',
    'app.suppliermanagement.purchasingdetail.shipments': '/app/suppliermanagement/purchasingdetail/shipments',
    'app.suppliermanagement.suppliercommadmin': '/app/suppliermanagement/suppliercommadmin',
    'app.suppliermanagement.suppliercommadmin.bodytext': '/app/suppliermanagement/suppliercommadmin/bodytext',
    'app.suppliermanagement.suppliercommadmin.chart': '/app/suppliermanagement/suppliercommadmin/chart',
    'app.suppliermanagement.suppliercommadmin.closing': '/app/suppliermanagement/suppliercommadmin/closing',
    'app.suppliermanagement.suppliercommadmin.header': '/app/suppliermanagement/suppliercommadmin/header',
    'app.suppliermanagement.suppliercommadmin.introduction': '/app/suppliermanagement/suppliercommadmin/introduction',
    'app.suppliermanagement.suppliercommadmin.letterlist': '/app/suppliermanagement/suppliercommadmin/letterlist',
    'app.suppliermanagement.supplierrecovery': '/app/suppliermanagement/supplierrecovery',
    'app.suppliermanagement.viewmonthlyresults': '/app/suppliermanagement/viewmonthlyresults',
    'app.suppliermanagement.viewmonthlyresults.bycommoditycode': '/app/suppliermanagement/viewmonthlyresults/bycommoditycode',
    'app.suppliermanagement.viewmonthlyresults.bypartnumber': '/app/suppliermanagement/viewmonthlyresults/bypartnumber',
    'app.suppliermanagement.viewmonthlyresults.bysupplier': '/app/suppliermanagement/viewmonthlyresults/bysupplier',
    'app.suppliermanagement.viewmonthlyresults.suppliergridview': '/app/suppliermanagement/viewmonthlyresults/suppliergridview',
    'app.suppliermanagement.viewmonthlyresults.vmrquerybuild': '/app/suppliermanagement/viewmonthlyresults/vmrquerybuild',
    
    // Suppliermaster module
    'app.suppliermaster': '/app/suppliermaster',
    'app.suppliermaster.smaddress': '/app/suppliermaster/smaddress',
    'app.suppliermaster.smassociateddocuments': '/app/suppliermaster/smassociateddocuments',
    'app.suppliermaster.smassociatedsubtiers': '/app/suppliermaster/smassociatedsubtiers',
    'app.suppliermaster.smcommodity': '/app/suppliermaster/smcommodity',
    'app.suppliermaster.smcurrentrating': '/app/suppliermaster/smcurrentrating',
    'app.suppliermaster.smgeneral': '/app/suppliermaster/smgeneral',
    'app.suppliermaster.smpartcertification': '/app/suppliermaster/smpartcertification',
    'app.suppliermaster.smpartstatus': '/app/suppliermaster/smpartstatus',
    'app.suppliermaster.smprocesscapability': '/app/suppliermaster/smprocesscapability',
    'app.suppliermaster.smqualitativeanalysis': '/app/suppliermaster/smqualitativeanalysis',
    'app.suppliermaster.smratinghistory': '/app/suppliermaster/smratinghistory',
    'app.suppliermaster.smreportsetup': '/app/suppliermaster/smreportsetup',
    'app.suppliermaster.smstatusupdate': '/app/suppliermaster/smstatusupdate',
    'app.suppliermaster.smsupplierrecovery': '/app/suppliermaster/smsupplierrecovery',
    'app.suppliermaster.smsurveyresults': '/app/suppliermaster/smsurveyresults',
    'app.suppliermaster.supplierquery': '/app/suppliermaster/supplierquery',
    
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
    'app.temperaturecontrolledmaterial': '/app/temperaturecontrolledmaterial',
    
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
    'app.traceableconfiguration': '/app/traceableconfiguration',
    'app.traceableconfiguration.deviceapproval': '/app/traceableconfiguration/deviceapproval',
    'app.traceableconfiguration.tcdetail': '/app/traceableconfiguration/tcdetail',
    'app.traceableconfiguration.tclist': '/app/traceableconfiguration/tclist',
    'app.traceableconfiguration.tcmanageindenture': '/app/traceableconfiguration/tcmanageindenture',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureconfig': '/app/traceableconfiguration/tcmanageindenture/tcmanageindentureconfig',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindenturedm': '/app/traceableconfiguration/tcmanageindenture/tcmanageindenturedm',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureeventhistory': '/app/traceableconfiguration/tcmanageindenture/tcmanageindentureeventhistory',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureip': '/app/traceableconfiguration/tcmanageindenture/tcmanageindentureip',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindenturelogevents': '/app/traceableconfiguration/tcmanageindenture/tcmanageindenturelogevents',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindenturenc': '/app/traceableconfiguration/tcmanageindenture/tcmanageindenturenc',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureri': '/app/traceableconfiguration/tcmanageindenture/tcmanageindentureri',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindenturerouting': '/app/traceableconfiguration/tcmanageindenture/tcmanageindenturerouting',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureti': '/app/traceableconfiguration/tcmanageindenture/tcmanageindentureti',
    'app.traceableconfiguration.tcmanageindenture.tcmanageindentureviewevent': '/app/traceableconfiguration/tcmanageindenture/tcmanageindentureviewevent',
    'app.traceableconfiguration.tcmassdataentry': '/app/traceableconfiguration/tcmassdataentry',
    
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
    'app.trainingmanagement': '/app/trainingmanagement',
    'app.trainingmanagement.tmclassscheduling': '/app/trainingmanagement/tmclassscheduling',
    'app.trainingmanagement.tmclassscheduling.classschedulinglist': '/app/trainingmanagement/tmclassscheduling/classschedulinglist',
    'app.trainingmanagement.tmclassscheduling.tmclass': '/app/trainingmanagement/tmclassscheduling/tmclass',
    'app.trainingmanagement.tmclassscheduling.tmscheduling': '/app/trainingmanagement/tmclassscheduling/tmscheduling',
    'app.trainingmanagement.tmjobtoskill': '/app/trainingmanagement/tmjobtoskill',
    'app.trainingmanagement.tmjobtoskill.tmjobtoskilllist': '/app/trainingmanagement/tmjobtoskill/tmjobtoskilllist',
    'app.trainingmanagement.tmjobtoskill.tmjobtoskillquery': '/app/trainingmanagement/tmjobtoskill/tmjobtoskillquery',
    'app.trainingmanagement.tmjobtoskill.tmjobtoskillrelation': '/app/trainingmanagement/tmjobtoskill/tmjobtoskillrelation',
    'app.trainingmanagement.tmjobtype': '/app/trainingmanagement/tmjobtype',
    'app.trainingmanagement.tmjobtype.tmjobtypeformview': '/app/trainingmanagement/tmjobtype/tmjobtypeformview',
    'app.trainingmanagement.tmjobtype.tmjobtypelist': '/app/trainingmanagement/tmjobtype/tmjobtypelist',
    'app.trainingmanagement.tmjobtype.tmjobtypequery': '/app/trainingmanagement/tmjobtype/tmjobtypequery',
    'app.trainingmanagement.tmpersonnelclass': '/app/trainingmanagement/tmpersonnelclass',
    'app.trainingmanagement.tmpersonnelclass.tmpersonnelclassformview': '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclassformview',
    'app.trainingmanagement.tmpersonnelclass.tmpersonnelclasslist': '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclasslist',
    'app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery': '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclassquery',
    'app.trainingmanagement.tmpersonnelmaster': '/app/trainingmanagement/personnelmaster',
    'app.trainingmanagement.tmpersonnelmaster.personnelmaster': '/app/trainingmanagement/tmpersonnelmaster/personnelmaster',
    'app.trainingmanagement.tmpersonnelmaster.tmbusinessunit': '/app/trainingmanagement/tmpersonnelmaster/tmbusinessunit',
    'app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist': '/app/trainingmanagement/tmpersonnelmaster/tmpersonnelmasterlist',
    'app.trainingmanagement.tmpersonneltoskillrelation': '/app/trainingmanagement/tmpersonneltoskillrelation',
    'app.trainingmanagement.tmpersonneltoskillrelation.tmpersonneltoskillrelationlist': '/app/trainingmanagement/tmpersonneltoskillrelation/tmpersonneltoskillrelationlist',
    'app.trainingmanagement.tmpersonneltoskillrelation.tmskillrelationlist': '/app/trainingmanagement/tmpersonneltoskillrelation/tmskillrelationlist',
    'app.trainingmanagement.tmpersonneltype': '/app/trainingmanagement/tmpersonneltype',
    'app.trainingmanagement.tmpersonneltype.tmpersonneltypeformview': '/app/trainingmanagement/tmpersonneltype/tmpersonneltypeformview',
    'app.trainingmanagement.tmpersonneltype.tmpersonneltypelist': '/app/trainingmanagement/tmpersonneltype/tmpersonneltypelist',
    'app.trainingmanagement.tmpersonneltype.tmpersonneltypequery': '/app/trainingmanagement/tmpersonneltype/tmpersonneltypequery',
    'app.trainingmanagement.tmreports': '/app/trainingmanagement/tmreports',
    'app.trainingmanagement.tmreports.skilllevelbypersonnel': '/app/trainingmanagement/tmreports/skilllevelbypersonnel',
    'app.trainingmanagement.tmreports.skillsexpiration': '/app/trainingmanagement/tmreports/skillsexpiration',
    'app.trainingmanagement.tmsetup': '/app/trainingmanagement/tmsetup',
    'app.trainingmanagement.tmsetup.tmsetupcomments': '/app/trainingmanagement/tmsetup/tmsetupcomments',
    'app.trainingmanagement.tmsetup.tmsetupescalation': '/app/trainingmanagement/tmsetup/tmsetupescalation',
    'app.trainingmanagement.tmsetup.tmsetuplist': '/app/trainingmanagement/tmsetup/tmsetuplist',
    'app.trainingmanagement.tmsetup.tmsetupvalidation': '/app/trainingmanagement/tmsetup/tmsetupvalidation',
    'app.trainingmanagement.tmskilllevel': '/app/trainingmanagement/tmskilllevel',
    'app.trainingmanagement.tmskilllevel.tmskillleveldetail': '/app/trainingmanagement/tmskilllevel/tmskillleveldetail',
    'app.trainingmanagement.tmskilllevel.tmskilllevellist': '/app/trainingmanagement/tmskilllevel/tmskilllevellist',
    'app.trainingmanagement.tmskilllevel.tmskilllevelquery': '/app/trainingmanagement/tmskilllevel/tmskilllevelquery',
    'app.trainingmanagement.tmskilllevel.tmskillleveltraining': '/app/trainingmanagement/tmskilllevel/tmskillleveltraining',
    
    // Transfer module
    'app.transfer': '/app/transfer',
    'app.transfer.transferlist': '/app/transfer/transferlist',
    
    // Unauthorizeddocumentviewer module
    'app.unauthorizeddocumentviewer': '/app/unauthorizeddocumentviewer',
    'app.unauthorizeddocumentviewer.unauthorizeddocumentviewerlist': '/app/unauthorizeddocumentviewer/unauthorizeddocumentviewerlist',
    'app.unauthorizeddocumentviewer.unauthorizeddocumentviewerquery': '/app/unauthorizeddocumentviewer/unauthorizeddocumentviewerquery',
    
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
    'app.workinstruction': '/app/workinstruction',
    'app.workinstruction.wilist': '/app/workinstruction/wilist',
    'app.workinstruction.workinstructionlist': '/app/workinstruction/workinstructionlist',
    'app.workinstruction.workinstructionquery': '/app/workinstruction/workinstructionquery',
    'app.workinstruction.workinstructionspecificcriteria': '/app/workinstruction/workinstructionspecificcriteria',
    'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritformview': '/app/workinstruction/workinstructionspecificcriteria/workinstructionspeccritformview',
    'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritlist': '/app/workinstruction/workinstructionspecificcriteria/workinstructionspeccritlist',
    'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritreview': '/app/workinstruction/workinstructionspecificcriteria/workinstructionspeccritreview',
    'app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritusage': '/app/workinstruction/workinstructionspecificcriteria/workinstructionspeccritusage',
    'app.workinstruction.workinstructionspecificinstructions': '/app/workinstruction/workinstructionspecificinstructions',
    'app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionsdata': '/app/workinstruction/workinstructionspecificinstructions/workinstructionspecificinstructionsdata',
    'app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionslist': '/app/workinstruction/workinstructionspecificinstructions/workinstructionspecificinstructionslist',
    'app.workinstruction.workinstructionsteprelation': '/app/workinstruction/workinstructionsteprelation',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria': '/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificcriteria',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritdetail': '/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritdetail',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritlist': '/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritlist',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritreview': '/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritreview',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritusage': '/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificcriteria/workinstructionstepspeccritusage',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions': '/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionsdata': '/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionsdata',
    'app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist': '/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionslist',
    'app.workinstruction.workorderapproval': '/app/workinstruction/workorderapproval',
    'app.workinstruction.workordersteprelation': '/app/workinstruction/workordersteprelation',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria': '/app/workinstruction/workordersteprelation/workorderstepspecificcriteria',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritformview': '/app/workinstruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritformview',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritlist': '/app/workinstruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritlist',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritreview': '/app/workinstruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritreview',
    'app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritusage': '/app/workinstruction/workordersteprelation/workorderstepspecificcriteria/workorderstepspeccritusage',
    'app.workinstruction.workordersteprelation.workorderstepspecificinstructions': '/app/workinstruction/workordersteprelation/workorderstepspecificinstructions',
    'app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionsdata': '/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionsdata',
    'app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist': '/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionslist',
    'app.workinstruction.workordersteprelation.workorderworkorderapproval': '/app/workinstruction/workordersteprelation/workorderworkorderapproval',
    
    // Workordertraveller module
    'app.workordertraveller': '/app/workordertraveller',
    'app.workordertraveller.wotlist': '/app/workordertraveller/wotlist',
    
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
    const stateName = url;
    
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
   * Check if two URLs share the same parent (sibling routes)
   * Example: /app/charmanagement/query and /app/charmanagement/list → true
   */
  private hasSameParent(currentUrl: string, targetUrl: string): boolean {
    // Clean URLs (remove query params and fragments)
    const cleanCurrent = currentUrl.split('?')[0].split('#')[0];
    const cleanTarget = targetUrl.split('?')[0].split('#')[0];

    // Get parent paths by removing last segment
    const currentParent = cleanCurrent.substring(0, cleanCurrent.lastIndexOf('/'));
    const targetParent = cleanTarget.substring(0, cleanTarget.lastIndexOf('/'));

    // Return true if parents match and are not empty
    return currentParent === targetParent && currentParent.length > 0;
  }

  /**
   * Navigate to URL and reload specific component
   * Integrates with ComponentReloadService for targeted reloading
   */
  navigateWithReload(url: string, stateData?: any, inherit: boolean = true): Promise<boolean> {
    const [basePath] = url.split('?');
    // Schedule reload logic if needed
    this.scheduleComponentReload(basePath);
    const finalStateData = this.getStateData(basePath, stateData, inherit);
    return this.router.navigate([basePath], { state: finalStateData });
  }

  navigate( url: any[], queryParams?: any, inherit: boolean = true): Promise<boolean> {
    inherit!!;
    const targetUrl = Array.isArray(url) ? url.join('/') : url;
    const stateData = this.getStateData(targetUrl, queryParams, inherit);
    return this.router.navigate(url, { state: stateData });
  }

  getStateData( url: string, queryParams?: any, inherit: boolean = true): any {
    const currentUrl = this.router.url;
    const targetUrl = url;
    const storedParams = this.stateInfoService.getCurrentStateParams() || {};

    const newParams = queryParams || {};

    // Check if navigating between sibling routes
    const areSiblings = this.hasSameParent(currentUrl, targetUrl);

    let finalState: any;

    if (areSiblings || inherit) {
      finalState = {
        ...storedParams,  // Base: stored params
        ...newParams      // Override: new params
      };
    } else {
      finalState = { ...newParams };
    }
    return finalState;
  }

}
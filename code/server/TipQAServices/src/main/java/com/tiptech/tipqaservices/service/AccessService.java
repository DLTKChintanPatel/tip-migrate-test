// LINT_TAG CF4C5BC95E43E8A20A4C0E855C4A495DE39BAEBD2087A15D7ACC2E574F4BE039
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.MdPwadmin;
import com.tiptech.tipqadatamodel.domain.NcPwadminExt;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.dto.AcMenuItemListResponseDTO;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.AccessControlModuleResponseDTO;
import com.tiptech.tipqadatamodel.dto.AmPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqPwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.CmPwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmePwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmePwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuGtAccessListResponseDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessSaveDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessSaveResponceDTO;
import com.tiptech.tipqadatamodel.dto.ModuleSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPwadminResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskPwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.SaveAccessControlModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveAuditManagementModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveComplaintHandlingModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveCorrectiveActionModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveDocumentManagementModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveGageAndToolModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveInProcessInspectionModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveModuleAccessRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveNonConformanceModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveReceivingInspectionModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveShopFloorExecutionModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveStatisticalProcessControlModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveSupplierRatingModuleDTO;
import com.tiptech.tipqadatamodel.dto.SaveTrainingManagementModuleDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.TmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.caPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.dmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.ncPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqaservices.dto.AcPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.AllowedModulesRequestDTO;
import com.tiptech.tipqaservices.dto.AllowedModulesResponseDTO;
import com.tiptech.tipqaservices.dto.GtAllPwadminReqDTO;
import com.tiptech.tipqaservices.dto.GtAllPwadminRespDTO;
import com.tiptech.tipqaservices.dto.GtPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.IpPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.MdPwadminResponseDTO;
import com.tiptech.tipqaservices.dto.MenuAccessItemReportRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SaveSnPwAdminRequestDTO;
import com.tiptech.tipqaservices.dto.SfePwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SnPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SpcPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.TcmPwAdminResponseDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRParameter;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

@Service(value = "AccessService")
@Scope("singleton")
public class AccessService {

    final static Logger logger = LogManager.getLogger(AccessService.class);

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    public SecurityGroupListResponseDTO getSecurityGroupList(SecurityGroupListRequestDTO request) {
        SecurityGroupListResponseDTO response = new SecurityGroupListResponseDTO();
        response.setSecurityGroupList(securityDAO.getSecurityGroups(request.getBusinessUnit()));
        return response;
    }

    public AcMenuItemListResponseDTO getMenuItemAccessList(MenuItemAccessRequestDTO request) {
        AcMenuItemListResponseDTO response = new AcMenuItemListResponseDTO();
        response.setMenuItemAccessList(
                securityDAO.getMenuItemAccessList(
                        request.getSecurityGroup(),
                        request.getBusinessUnit(),
                        request.getModuleType(),
                        request.getAcGtsn()));
        return response;
    }

    public AccessControlModuleResponseDTO getAccessControlModuleData(ModuleSetupRequestDTO request) {
        AccessControlModuleResponseDTO response = new AccessControlModuleResponseDTO();
        response.setAcPwadmin(securityDAO.getAccessControlModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }

    public AccessControlModuleResponseDTO saveOrUpdateAccessControlModule(SaveAccessControlModuleDTO saveAccessControlModuleDTO) {
        AccessControlModuleResponseDTO response = new AccessControlModuleResponseDTO();
        if (securityDAO.saveOrUpdateAccessControlModule(saveAccessControlModuleDTO.getAcPwadmin())) {
            response.setAcPwadmin(saveAccessControlModuleDTO.getAcPwadmin());
        }
        return response;
    }

    public ncPwAdminResponseDTO getNonConformanceModuleData(ModuleSetupRequestDTO request) {
        ncPwAdminResponseDTO response = new ncPwAdminResponseDTO();
        response.setNcPwAdmin(securityDAO.getNonConformanceModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }

    public ncPwAdminResponseDTO saveOrUpdateNonConformanceModule(SaveNonConformanceModuleDTO request) {
        ncPwAdminResponseDTO response = new ncPwAdminResponseDTO();
        NcPwadminExt ncPwadminExt = request.getNcPwadmin().getNcPwadminExt();
        if(ncPwadminExt == null) {
            ncPwadminExt = new NcPwadminExt();
        }
        ncPwadminExt.setNcPwadmin(request.getNcPwadmin());
        request.getNcPwadmin().setNcPwadminExt(ncPwadminExt);
        securityDAO.saveOrUpdate(request.getNcPwadmin());
        response.setNcPwAdmin(securityDAO.getNonConformanceModuleData(request.getNcPwadmin().getSecurityGroup(), request.getNcPwadmin().getBusinessUnit()));
        return response;
    }

    public RiPwadminResponseDTO getReceivingInspectionModuleData(ModuleSetupRequestDTO request) {
        RiPwadminResponseDTO response = new RiPwadminResponseDTO();
        response.setRiPwadmin(
                securityDAO.getReceivingInspectionModuleData(request.getSecurityGroup(),
                        request.getBusinessUnit()));
        return response;
    }

    public RiPwadminResponseDTO saveOrUpdateReceivingInspectionModule(SaveReceivingInspectionModuleDTO request) {
        RiPwadminResponseDTO response = new RiPwadminResponseDTO();
        securityDAO.saveOrUpdate(request.getRiPwadmin());
        response.setRiPwadmin(securityDAO.getReceivingInspectionModuleData(request.getRiPwadmin().getSecurityGroup(), request.getRiPwadmin().getBusinessUnit()));
        return response;
    }

    public caPwAdminResponseDTO getCorrectiveActionData(ModuleSetupRequestDTO request) {
        caPwAdminResponseDTO response = new caPwAdminResponseDTO();
        response.setCaPwadmin(
                securityDAO.getCorrectiveActionModuleData(request.getSecurityGroup(),
                        request.getBusinessUnit()));
        return response;
    }

    public caPwAdminResponseDTO saveOrUpdateCorrectiveActionModule(SaveCorrectiveActionModuleDTO request) {
        caPwAdminResponseDTO response = new caPwAdminResponseDTO();
        securityDAO.saveOrUpdate(request.getCaPwadmin());
        response.setCaPwadmin(securityDAO.getCorrectiveActionModuleData(request.getCaPwadmin().getSecurityGroup(), request.getCaPwadmin().getBusinessUnit()));
        return response;
    }

    public ChPwadminResponseDTO getComplaintHandlingModuleData(ModuleSetupRequestDTO request) {
        ChPwadminResponseDTO response = new ChPwadminResponseDTO();
        response.setChPwadmin(
                securityDAO.getComplaintHandlingModuleData(request.getSecurityGroup(),
                        request.getBusinessUnit()));
        return response;
    }

    public ChPwadminResponseDTO saveOrUpdateComplaintHandlingModule(SaveComplaintHandlingModuleDTO request) {
        ChPwadminResponseDTO response = new ChPwadminResponseDTO();
        securityDAO.saveOrUpdate(request.getChPwadmin());
        response.setChPwadmin(securityDAO.getComplaintHandlingModuleData(request.getChPwadmin().getSecurityGroup(), request.getChPwadmin().getBusinessUnit()));
        return response;
    }

    public AmPwadminResponseDTO getAuditManagementModuleData(ModuleSetupRequestDTO request) {
        AmPwadminResponseDTO response = new AmPwadminResponseDTO();
        response.setAmPwadmin(
                securityDAO.getAuditManagementModuleData(request.getSecurityGroup(),
                        request.getBusinessUnit()));
        return response;
    }

    public AmPwadminResponseDTO saveOrUpdateAuditManagementModule(SaveAuditManagementModuleDTO request) {
        AmPwadminResponseDTO response = new AmPwadminResponseDTO();
        securityDAO.saveOrUpdate(request.getAmPwadmin());
        response.setAmPwadmin(securityDAO.getAuditManagementModuleData(
                request.getAmPwadmin().getSecurityGroup(), 
                request.getAmPwadmin().getBusinessUnit()));
        return response;
    }

    public dmPwAdminResponseDTO getDocumentManagementModuleData(ModuleSetupRequestDTO request) {
        dmPwAdminResponseDTO response = new dmPwAdminResponseDTO();
        response.setDmPwadmin(
                securityDAO.getDocumentManagementModuleData(request.getSecurityGroup(),
                        request.getBusinessUnit()));
        return response;
    }

    public dmPwAdminResponseDTO saveOrUpdateDocumentManagementModule(SaveDocumentManagementModuleDTO request) {
        dmPwAdminResponseDTO response = new dmPwAdminResponseDTO();
        securityDAO.saveOrUpdate(request.getDmPwadmin());
        response.setDmPwadmin(securityDAO.getDocumentManagementModuleData(
                request.getDmPwadmin().getSecurityGroup(), 
                request.getDmPwadmin().getBusinessUnit()));
        return response;
    }

    public SrPwAdminResponseDTO getSupplierRatingModuleData(ModuleSetupRequestDTO request){
        SrPwAdminResponseDTO response = new SrPwAdminResponseDTO();
        response.setSrPwadmin(securityDAO.getSupplierRatingModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }
    
    public SrPwAdminResponseDTO saveOrUpdateSupplierRatingModule(SaveSupplierRatingModuleDTO request){
        SrPwAdminResponseDTO response = new SrPwAdminResponseDTO();
        securityDAO.saveOrUpdate(request.getSrPwadmin());
        response.setSrPwadmin(securityDAO.getSupplierRatingModuleData(request.getSrPwadmin().getSecurityGroup(), request.getSrPwadmin().getBusinessUnit()));
        return response;
    }
    
    public TmPwAdminResponseDTO getTrainingManagementModuleData(ModuleSetupRequestDTO request) {
        TmPwAdminResponseDTO response = new TmPwAdminResponseDTO();
        response.setTmPwAdmin(securityDAO.getTrainingManagementModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }
    
    public TmPwAdminResponseDTO saveOrUpdateTrainingManagementModule(SaveTrainingManagementModuleDTO request){
        TmPwAdminResponseDTO response = new TmPwAdminResponseDTO();
        securityDAO.saveOrUpdate(request.getTmPwAdmin());
        response.setTmPwAdmin(securityDAO.getTrainingManagementModuleData(request.getTmPwAdmin().getSecurityGroup(), request.getTmPwAdmin().getBusinessUnit()));
        return response;
    }
    
    public IpPwAdminResponseDTO getInProcessInspectionModuleData(ModuleSetupRequestDTO request) {
        IpPwAdminResponseDTO response = new IpPwAdminResponseDTO();
        response.setIpPwadmin(
                securityDAO.getInProcessInspectionModuleData(request.getSecurityGroup(), 
                request.getBusinessUnit()));
        return response;
    }
    
    public IpPwAdminResponseDTO saveOrUpdateInProcessInspectionModule(
            SaveInProcessInspectionModuleDTO request) {
        
        IpPwadmin ipPwadmin = request.getIpPwadmin();
        securityDAO.saveOrUpdate(ipPwadmin);
        ipPwadmin = securityDAO.getInProcessInspectionModuleData(
                ipPwadmin.getSecurityGroup(),
                ipPwadmin.getBusinessUnit());

        IpPwAdminResponseDTO response = new IpPwAdminResponseDTO();
        response.setIpPwadmin(ipPwadmin);
        return response;
    }

    public MenuGtAccessListResponseDTO getMenuGtAccessList(MenuItemAccessRequestDTO request) {
        MenuGtAccessListResponseDTO response = new MenuGtAccessListResponseDTO();
        response.setMenuGtAccessList(
                securityDAO.getMenuGtAccessList(
                        request.getSecurityGroup(),
                        request.getBusinessUnit()));
        return response;
    }

    public GtPwadminResponseDTO getGageAndToolModuleData(ModuleSetupRequestDTO request) {
        GtPwadminResponseDTO response = new GtPwadminResponseDTO();
         GtPwadmin gtPwadmin = securityDAO.getGageAndToolModuleData(
            request.getAcGtsn(), 
            request.getBusinessUnit());
         if(isNull(gtPwadmin)){
             gtPwadmin = new GtPwadmin(0, request.getAcGtsn(), "F", "T", "F", "F", request.getBusinessUnit(), "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "T", "F", "F", "F", "F", "F", "F");
             Object objectFromDb = (GtPwadmin) securityDAO.saveObjectInDb(gtPwadmin);
             gtPwadmin = (GtPwadmin)objectFromDb;
         }
         response.setGtPwadmin(gtPwadmin);

        return response;
    }

    public GtAllPwadminRespDTO getGageAndToolModuleData(GtAllPwadminReqDTO request) {
        GtAllPwadminRespDTO response = new GtAllPwadminRespDTO();
        List<GtPwadmin> gtPwadminList = securityDAO.getGtPwadminList(request.getBusinessUnit(), request.getSecurityGroupList());
        boolean isGtMotdEnabled = false;
        if(!isNull(gtPwadminList)) {
            for (GtPwadmin gtPwadmin : gtPwadminList) {
                if ("T".equals(gtPwadmin.getModSpecificMotd())) {
                    isGtMotdEnabled = true;
                    break;
                }
            }
        }
        response.setGtPwadminList(gtPwadminList);
        response.setGtMotdEnabled(isGtMotdEnabled);
        return response;
    }

    public GtPwadminResponseDTO saveOrUpdateGageAndToolModule(
            SaveGageAndToolModuleDTO request) throws Exception {
        GtPwadmin gtPwadmin = request.getGtPwadmin();
        securityDAO.saveOrUpdate(gtPwadmin);
        gtPwadmin = securityDAO.getGageAndToolModuleData(
                request.getAcGtsn(),
                gtPwadmin.getBusinessUnit());
        GtPwadminResponseDTO response = new GtPwadminResponseDTO();
        response.setGtPwadmin(gtPwadmin);
        return response;
    }

    public SfePwAdminResponseDTO getShopFloorExecutionModuleData(ModuleSetupRequestDTO request){
        SfePwAdminResponseDTO response = new SfePwAdminResponseDTO();
        SfePwadmin sfePwadmin = securityDAO.getShopFloorExecutionModuleData(request.getSecurityGroup(),
                request.getBusinessUnit());
        if(isNull(sfePwadmin)){
            sfePwadmin =  new SfePwadmin();
            sfePwadmin.update(0, request.getSecurityGroup(), "F", "T", request.getBusinessUnit(), "T", "T", "F","F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "F", "F");
            Object objectFromDb = (SfePwadmin) securityDAO.saveObjectInDb(sfePwadmin);
            sfePwadmin = (SfePwadmin)objectFromDb;
         }
        response.setSfePwadmin(sfePwadmin);
        return response;
    }
    
    public SfePwAdminResponseDTO saveOrUpdateShopFloorExecutionModule(
            SaveShopFloorExecutionModuleDTO request){
        
        SfePwadmin sfePwadmin = request.getSfePwadmin();
        securityDAO.saveOrUpdate(sfePwadmin);
        sfePwadmin = securityDAO.getShopFloorExecutionModuleData(sfePwadmin.getSecurityGroup(),
                sfePwadmin.getBusinessUnit());
        
        SfePwAdminResponseDTO response = new SfePwAdminResponseDTO();
        response.setSfePwadmin(sfePwadmin);
        return response;
    }
    
    public MenuItemAccessSaveResponceDTO saveOrUpdateModuleAccess(SaveModuleAccessRequestDTO request) {
        List<AcModuleAccess> acModuleAccessList = request.getAcModuleAccessList();
        List<MenuItemAccessSaveDTO> moduleAccessChanges = securityDAO.saveOrUpdateModuleAccess(acModuleAccessList);
        MenuItemAccessSaveResponceDTO response = new MenuItemAccessSaveResponceDTO();
        response.setModuleAccessChanges(moduleAccessChanges);
        return response;
    }

    public AllowedModulesResponseDTO getAllowedModules(AllowedModulesRequestDTO request) {
        String loginId = userInfo.getLoginId();
        String businessUnit = request.getBusinessUnit();

        List<String> allowedModules = securityDAO.getAllowedModules(loginId, businessUnit);
        AllowedModulesResponseDTO response = new AllowedModulesResponseDTO();
        response.setModuleList(allowedModules);

        return response;
    }

    public AcPwadminResponseDTO getPwadmin(pwAdminRequestDTO request) throws Exception {
        AcPwadmin AcPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), AcPwadmin.class);
        AcPwadminResponseDTO response = new AcPwadminResponseDTO();
        response.setAcPwadmin(AcPwAdmin);
        return response;
    }

    public SnPwAdminResponseDTO getSerialNumberModuleSetup(ModuleSetupRequestDTO request) throws Exception {
        SnPwAdminResponseDTO response = new SnPwAdminResponseDTO();
        List<String> securityGroupList = new ArrayList<>(1);
        securityGroupList.add(request.getSecurityGroup());
        response.setSnPwadmin(securityDAO.getPwadmin(securityGroupList, request.getBusinessUnit(), SnPwadmin.class));
        return response;
    }

    public SnPwAdminResponseDTO saveOrUpdateSerialNumberModuleSetup(SaveSnPwAdminRequestDTO request) throws Exception {
        SnPwAdminResponseDTO response = new SnPwAdminResponseDTO();
        securityDAO.saveOrUpdate(request.getSnPwadmin());
        List<String> securityGroupList = new ArrayList<>(1);
        securityGroupList.add(request.getSecurityGroup());
        response.setSnPwadmin(securityDAO.getPwadmin(securityGroupList, request.getBusinessUnit(), SnPwadmin.class));
        return response;
    }

    public SpcPwAdminResponseDTO getStatisticalProcessControlModuleData(ModuleSetupRequestDTO request) {
        SpcPwAdminResponseDTO response = new SpcPwAdminResponseDTO();
        response.setSpcPwadmin(securityDAO.getStatisticalProcessControlModuleData(request.getSecurityGroup(),
                request.getBusinessUnit()));
        return response;
    }

    public TcmPwAdminResponseDTO getTemperatureControlledInventoryModuleData(ModuleSetupRequestDTO request) throws Exception {
        TcmPwAdminResponseDTO response = new TcmPwAdminResponseDTO();
        List<String> securityGroups = new ArrayList<>();
        if(request.getSecurityGroup() == null) {
            securityGroups = userInfo.getSecurityGroups();
        } else {
            securityGroups.add(request.getSecurityGroup());
        }
        TcmPwadmin pwadmin = securityDAO.getPwadmin(securityGroups,
                request.getBusinessUnit(), TcmPwadmin.class);
        // Set default value if does not exist
        if(pwadmin == null) {
            pwadmin = new TcmPwadmin();
            pwadmin.setAllowInventoryItemSplit("F");
            pwadmin.setAllowInventoryRequalification("F");
            pwadmin.setAllowPreReleaseCheckOut("F");
            pwadmin.setLimitChangeInventoryStatusOnly("F");
            pwadmin.setConditionalFormattingAllowance(0);
            pwadmin.setSecurityGroup(request.getSecurityGroup());
            pwadmin.setBusinessUnit(request.getBusinessUnit());
            pwadmin.setAllowTransAllocLabWork("F");
            pwadmin.setAllowEntryRemRoomMins("F");
            pwadmin.setAllowEntryShelflifeExpdate("F");
            pwadmin.setTcmPwadminPk(0);
        }
        response.setTcmPwadmin(pwadmin);
        return response;
    }

    public SpcPwAdminResponseDTO saveOrUpdateStatisticalProcessControlModule(
            SaveStatisticalProcessControlModuleDTO request) {

        SpcPwadmin spcPwadmin = request.getSpcPwadmin();
        securityDAO.saveOrUpdate(spcPwadmin);
        spcPwadmin = securityDAO.getStatisticalProcessControlModuleData(spcPwadmin.getSecurityGroup(),
                spcPwadmin.getBusinessUnit());

        SpcPwAdminResponseDTO response = new SpcPwAdminResponseDTO();
        response.setSpcPwadmin(spcPwadmin);
        return response;
    }

    public BaseDTO saveOrUpdateTemperatureControlledInventoryModule(TcmPwAdminResponseDTO request) {
        TcmPwadmin pwadmin = request.getTcmPwadmin();
        pwadmin.setSecurityGroup(request.getSecurityGroup());
        pwadmin.setBusinessUnit(request.getBusinessUnit());
        securityDAO.saveOrUpdate(pwadmin);
        BaseDTO response = new BaseDTO();
        return response;
    }
    
    public MdPwadminResponseDTO getMasterDataModuleData(ModuleSetupRequestDTO request) throws Exception {
        MdPwadminResponseDTO response = new MdPwadminResponseDTO();
        List<String> securityGroupList = new ArrayList<>();
        if (request.getSecurityGroup() == null ) {
            securityGroupList = userInfo.getSecurityGroups();
        } else {
            securityGroupList.add((String) request.getSecurityGroup());
        }
        MdPwadmin mdPwadmin = securityDAO.getPwadmin(securityGroupList, request.getBusinessUnit(), MdPwadmin.class);
        // set default if not found
        if (mdPwadmin == null) {
            mdPwadmin = new MdPwadmin();
            mdPwadmin.setBusinessUnit(request.getBusinessUnit());
            mdPwadmin.setSecurityGroup(request.getSecurityGroup());
//            mdPwadmin.setAlwEditMfgPlan("F");
//            mdPwadmin.setAlwPriorRlsPlan("F");
//            mdPwadmin.setAlwRmvHold("F");
//            mdPwadmin.setAlwAssocMfgPlan("F");
            mdPwadmin.setAlwAddRequirement("F");
            mdPwadmin.setAllowApprovalOverride("F");
            mdPwadmin.setAlwEditWorkOrder("F");
            mdPwadmin.setMdPwadminPk(0);
        }
        response.setMdPwadmin(mdPwadmin);
        return response;
    }

    public MdPwadminResponseDTO saveOrUpdateMasterDataModule(MdPwadminResponseDTO request) throws Exception {
        MdPwadminResponseDTO response = new MdPwadminResponseDTO();
        MdPwadmin mdPwadmin = request.getMdPwadmin();
        mdPwadmin.setSecurityGroup(request.getSecurityGroup());
        mdPwadmin.setBusinessUnit(request.getBusinessUnit());
        
        securityDAO.saveOrUpdate(mdPwadmin);
        List<String> securityGroupList = new ArrayList<>();
        securityGroupList.add(request.getSecurityGroup());
        response.setMdPwadmin(securityDAO.getPwadmin(securityGroupList, request.getBusinessUnit(), MdPwadmin.class));
        return response;
    }

    public ApqPwAdminResponseDTO getAdvProductQualityModuleData(ModuleSetupRequestDTO request) {
        ApqPwAdminResponseDTO response = new ApqPwAdminResponseDTO();
        response.setApqPwadmin(securityDAO.getAdvProductQualityModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }

    public CmPwAdminResponseDTO getChangeManagementModuleData(ModuleSetupRequestDTO request) {
        CmPwAdminResponseDTO response = new CmPwAdminResponseDTO();
        response.setCmPwadmin(securityDAO.getChangeManagementModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }

    public FmePwAdminResponseDTO getFailureModeEffectsModuleData(ModuleSetupRequestDTO request) {
        FmePwAdminResponseDTO response = new FmePwAdminResponseDTO();
        response.setFmePwadmin(securityDAO.getFailureModeEffectsModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }

    public RskPwAdminResponseDTO getRiskManagementModuleData(ModuleSetupRequestDTO request) {
        RskPwAdminResponseDTO response = new RskPwAdminResponseDTO();
        response.setRskPwadmin(securityDAO.getRiskManagementModuleData(request.getSecurityGroup(), request.getBusinessUnit()));
        return response;
    }

    public ApqPwAdminResponseDTO saveOrUpdateAdvProductQualityModule(ApqPwAdminRequestDTO request) {
        ApqPwAdminResponseDTO response = new ApqPwAdminResponseDTO();
        securityDAO.saveOrUpdate(request.getApqPwadmin());
        response.setApqPwadmin(securityDAO.getAdvProductQualityModuleData(request.getApqPwadmin().getSecurityGroup(), request.getApqPwadmin().getBusinessUnit()));
        return response;
    }

    public CmPwAdminResponseDTO saveOrUpdateChangeManagementModule(CmPwAdminRequestDTO request) {
        CmPwAdminResponseDTO response = new CmPwAdminResponseDTO();
        if(request.getCmPwadmin() != null) {
            securityDAO.saveOrUpdate(request.getCmPwadmin());
            response.setCmPwadmin(securityDAO.getChangeManagementModuleData(request.getCmPwadmin().getSecurityGroup(), request.getCmPwadmin().getBusinessUnit()));
        }
        return response;
    }

    public RskPwAdminResponseDTO saveOrUpdateRiskManagementModule(RskPwAdminRequestDTO request) {
        RskPwAdminResponseDTO response = new RskPwAdminResponseDTO();
        securityDAO.saveOrUpdate(request.getRskPwadmin());
        response.setRskPwadmin(securityDAO.getRiskManagementModuleData(request.getRskPwadmin().getSecurityGroup(), request.getRskPwadmin().getBusinessUnit()));
        return response;
    }

    public FmePwAdminResponseDTO saveOrUpdateFailureModeEffectsModule(FmePwAdminRequestDTO request) {
        FmePwAdminResponseDTO response = new FmePwAdminResponseDTO();
        securityDAO.saveOrUpdate(request.getFmePwadmin());
        response.setFmePwadmin(securityDAO.getFailureModeEffectsModuleData(request.getFmePwadmin().getSecurityGroup(), request.getFmePwadmin().getBusinessUnit()));
        return response;
    }

    public List<String> getSecurityGroupList(String loginId, String businessUnit) {
        List<AcSecurityGroupDTO> securityGroupDTOs = securityDAO.getSecurityGroups(loginId, businessUnit);
        List<String> securityGroups = new ArrayList<>();

        for(AcSecurityGroupDTO secGroupDTO: securityGroupDTOs) {
            securityGroups.add(secGroupDTO.getSecurityGroup());
        }

        return securityGroups;
    }

    public ReportResponseDTO generateMenuItemAccessReport(MenuAccessItemReportRequestDTO request) throws Exception {
        ReportResponseDTO response;
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "menuItemAccessReport" + File.separator + "menuItemAccessReport.jasper";
        response = fillMenuItemAccessReport(compiledReportFilePath, request);
        return response;
    }

    private ReportResponseDTO fillMenuItemAccessReport(String compiledReportFilePath, MenuAccessItemReportRequestDTO request) throws Exception {

        Map parameters = new HashMap();

        AcSecurityGroup securityGroup = null;
        if (!isNull(request.getSecurityGroup())) {
            securityGroup = securityDAO.getSecurityGroup(request.getSecurityGroup(), request.getBusinessUnit());
        }

        parameters.put("securityGroup", request.getSecurityGroup());
        parameters.put("securityGroupDesc", isNull(securityGroup) ? "" : securityGroup.getSecurityDesc());
        parameters.put("moduleType", request.getModuleType());
        parameters.put("menuItemAccessList", request.getMenuItemAccessList());
        String sqlQuery = "";
        if (request.isShowSqlQuery()) {
            sqlQuery = replaceParametersInMenuItemAccessQuery(securityDAO.getMenuItemAccessListSqlQuery(request.getModuleType(), false).toString(),
                    request.getSecurityGroup(), request.getBusinessUnit(), request.getModuleType(), request.getAcGtsn());
        }
        parameters.put("sqlQuery", sqlQuery);

        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            String fileName = "MENU_ITEM_ACCESS_" + request.getSecurityGroup() + "_" + request.getModuleType() + ".pdf";
            reportService.exportToPdf(jasperPrint, response, fileName);
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private String replaceParametersInMenuItemAccessQuery(String query, String securityGroup,
                                                                 String businessUnit, String moduleType, Long acGtsn) {
        query = query.replaceAll(":SECURITYGROUP", securityGroup);
        query = query.replaceAll(":BUSINESS_UNIT", businessUnit);
        query = query.replaceAll(":MODULE_TYPE", moduleType);

        if ("GT".equals(moduleType)) {
            query = query.replaceAll(":AC_GTSN", Long.toString(acGtsn));
        }
        return query;
    }
}

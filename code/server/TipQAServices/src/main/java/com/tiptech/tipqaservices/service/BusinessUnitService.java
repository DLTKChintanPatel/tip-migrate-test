// LINT_TAG 4D2874EBAD199A6DB2CC45857A429F138DEFCAEBE3822968BF4C3ED0FD7E5CDE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitHelperDAO;
import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroupExt;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GBusinessUnitExt;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RskPwadmin;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessMapRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessMapResponseDTO;
import com.tiptech.tipqadatamodel.dto.getToolForBuCreateRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.BusinessUnitListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateBusinessUnitRequestDTO;
import org.apache.commons.codec.binary.Base64;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.naming.InitialContext;
import javax.naming.NamingException;
import javax.sql.DataSource;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "BusinessUnitService")
@Scope("singleton")
public class BusinessUnitService {
    
    private static final String ADMIN_GROUP = "SUPERUSER";
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;
    
    @Autowired
    private BusinessUnitHelperDAO businessUnitHelperDao;
    
    @Autowired
    private SecurityGroupService securityGroupService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GtTypeDOA gtTypeDao;
    
    @Autowired
    private GtStockRoomDAO gtStockRoomDAO;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UtilDAO utilDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private SupplierSiteMigrationService supplierSiteMigrationService;

    @Autowired
    private ToolDAO toolDAO;

    @Autowired
    private UserService userService;

    @Autowired
    private UtilService utilService;

    /* If current BU is MBU then return MBU. If current BU is CBU then return CBU and its MBU*/
    @Transactional
    public List<String> getBusinessUnitList(String childBusinessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getBusinessUnitList(session, childBusinessUnit);
    }
    
    @Transactional
    public List<String> getChildParentBusinessUnitList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getChildParentBusinessUnitList(session, businessUnit);
    }

    /**
     * TODO - Do not use this method till the ticket is resolved : https://customerportal.tiptech.com/browse/TWJ-6261
     * @param session
     * @param businessUnit
     * @return
     */
    public List<String> getChildParentBusinessUnitList(Session session, String businessUnit) {
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);
        List<String> businessUnitList = new ArrayList<>();
        if (gBusinessUnit != null) {
            businessUnitList.add(gBusinessUnit.getBusinessUnit());
            if (gBusinessUnit.getBusinessUnit().equals(gBusinessUnit.getParentBu())) {
                List<GBusinessUnit> childBusinessUnits = businessUnitDao.getGBusinessUnitChildren(session, gBusinessUnit.getParentBu());
                for (GBusinessUnit bu : childBusinessUnits) {
                    if (!bu.getBusinessUnit().equals(gBusinessUnit.getBusinessUnit())) {
                        businessUnitList.add(bu.getBusinessUnit());
                    }
                }
            } else {
                businessUnitList.add(gBusinessUnit.getParentBu());
            }
        }
        return businessUnitList;
    }

    public List<String> getBusinessUnitList(Session session, String childBusinessUnit){
        GBusinessUnit gBusinessUnit;
        if (session != null) {
            gBusinessUnit = businessUnitDao.getGBusinessUnit(childBusinessUnit, session);
        } else {
            gBusinessUnit = businessUnitDao.getGBusinessUnit(childBusinessUnit);
        }
        if(gBusinessUnit == null) {
            throw new IllegalArgumentException("The provided business unit : "+childBusinessUnit +" does not exist in the system and is invalid.");
        }
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(childBusinessUnit);
        if (gBusinessUnit.getParentBu() != null) {
            businessUnitList.add(gBusinessUnit.getParentBu());
        }
        return businessUnitList;
    }
    
    public List<String> getBusinessUnitListWithSession(Session session, String childBusinessUnit){
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(childBusinessUnit, session);
       // GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnitWithSession(childBusinessUnit, session);
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(childBusinessUnit);
        businessUnitList.add(gBusinessUnit.getParentBu());
        return businessUnitList;
    }
 
    public List<GBusinessUnit> getBusinessUnitFullList(String childBusinessUnit) {
        List<GBusinessUnit> buList;
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(childBusinessUnit);
        String parentBusinessUnit = gBusinessUnit.getParentBu();
        if ( StringUtils.isEmpty(parentBusinessUnit) ) {
            buList = new ArrayList<>();
        } else {
            buList = getBusinessUnitFullList(parentBusinessUnit);            
        }
        buList.add(gBusinessUnit);
        return buList;
    }

    public List<String> getBusinessUnitStringList(List<GBusinessUnit> buList) {
        List<String> stringList = new ArrayList();
        for ( GBusinessUnit current : buList ) {
            stringList.add(current.getBusinessUnit());
        }
        return stringList;
    }
    
    /* If current BU is MBU and Security Group Param "Allow user to Query Local Business Unit data from the Master Business Unit" being enabled then return MBU as well as all CBU or only MBU. If current BU is CBU then return CBU and its MBU*/
    @Transactional
    public List<String> getChildrenOrParentBusinessUnits(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getChildrenOrParentBusinessUnits(session, businessUnit);
    }
        
    public List<String> getChildrenOrParentBusinessUnits(Session session, String businessUnit) {
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);
        List<String> businessUnitList = new ArrayList<>();
        
        if (gBusinessUnit != null) {
            //String allowQueryLbuCodeMaint = !isNull(userInfo) && !isNull(userInfo.getConsolidatedSecurityGroup()) ? userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint() : "T"; // For API's when user will not login
            if (gBusinessUnit.getParentBu() != null) {
                if (gBusinessUnit.getBusinessUnit().equals(gBusinessUnit.getParentBu())) {
//                    if ("T".equals(allowQueryLbuCodeMaint)) {
                    List<GBusinessUnit> childBusinessUnits = businessUnitDao.getGBusinessUnitChildren(session, gBusinessUnit.getParentBu());
                    for (GBusinessUnit bu : childBusinessUnits) {
                        businessUnitList.add(bu.getBusinessUnit());
                    }
//                    } else {
//                        businessUnitList.add(gBusinessUnit.getParentBu());
//                    }

                } else {
                    businessUnitList.add(gBusinessUnit.getBusinessUnit());
                    businessUnitList.add(gBusinessUnit.getParentBu());
                }
            } else {
                businessUnitList.add(gBusinessUnit.getBusinessUnit());
            }
        }
        return businessUnitList;
    }

    /* If current BU is MBU and Security Group Param "Allow user to Query Local Business Unit data from the Master Business Unit" being enabled then return MBU as well as all CBU or only MBU. If current BU is CBU then return CBU and its MBU*/
    @Transactional
    public List<String> getAllChildrenOrParentBusinessUnits(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getAllChildrenOrParentBusinessUnits(session, businessUnit);
    }

    public List<String> getAllChildrenOrParentBusinessUnits(Session session, String businessUnit) {
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);
        List<String> businessUnitList = new ArrayList<>();

        if (gBusinessUnit != null) {
            if (gBusinessUnit.getParentBu() != null) {
                if (gBusinessUnit.getBusinessUnit().equals(gBusinessUnit.getParentBu())) {
                    List<GBusinessUnit> childBusinessUnits = businessUnitDao.getGBusinessUnitChildren(session, gBusinessUnit.getParentBu());
                    for (GBusinessUnit bu : childBusinessUnits) {
                        businessUnitList.add(bu.getBusinessUnit());
                    }
                } else {
                    businessUnitList.add(gBusinessUnit.getBusinessUnit());
                    businessUnitList.add(gBusinessUnit.getParentBu());
                }
            } else {
                businessUnitList.add(gBusinessUnit.getBusinessUnit());
            }
        }
        return businessUnitList;
    }

    // returns list with this businessunit and parent if it has one or
    // if master bu, then children that the user has.
    public List<String> getExtendedBusinessUnitList( String businessUnit ) {
        List<String> buList = new ArrayList<>();
        buList.add( businessUnit );
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit);
        if ( StringUtils.isNotEmpty( gBusinessUnit.getParentBu() ) ) {
            buList.add( gBusinessUnit.getParentBu() );
        } else {
            Set<String> childBus = new HashSet<>();
            String allowQueryLbuCodeMaint = userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint();
            if ( "T".equals(allowQueryLbuCodeMaint ) ) {
                List<GBusinessUnit> childBusinessUnits = businessUnitDao.getGBusinessUnitChildren( businessUnit );
                for (GBusinessUnit bu : childBusinessUnits) {
                    childBus.add(bu.getBusinessUnit());
                }
                // get ac_ids_bum list
                Set<String> allowed = businessUnitDao.getUserAllowedBU( userInfo.getLoginId() );
                // intersect
                childBus.retainAll( allowed );
                buList.addAll( childBus );
            }
        }
        return buList;
    }
    
    public List<String> getListOfCBUAndMBU() {
        List<String> buList = new ArrayList<>();
        String loginId = userInfo.getLoginId();
        String parentBu = userInfo.getMasterBusinessUnit();
        String childBu = userInfo.getBusinessUnit();
        String allowQueryLbuCodeMaint = userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint();
        List<String> groupList = userInfo.getSecurityGroups();
        if(StringUtils.isNotEmpty(parentBu) && parentBu.equals(childBu)) {
            if( "T".equals(allowQueryLbuCodeMaint) ) {
                buList = businessUnitDao.getAllowedChildren( loginId, parentBu, groupList);
            } else{
                buList.add(parentBu);
            }
        } else if(StringUtils.isNotEmpty(parentBu) && !parentBu.equals(childBu)) {
            buList.add(childBu);
            buList.add(parentBu);
        } else {
            buList.add(childBu);
        }
        return buList;
    }
    
    public List<String> getAmListOfCBUAndMBU(){
        List<String> businessUnitList = new ArrayList<>();
        String loginId = userInfo.getLoginId();
        String parentBu = userInfo.getMasterBusinessUnit();
        String childBu = userInfo.getBusinessUnit();
        String allowQueryLbuCodeMaint = userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint();
        List<String> groupList = userInfo.getSecurityGroups();
        if(!isNullorEmpty(parentBu) && parentBu.equals(childBu)){
            if( "T".equals(allowQueryLbuCodeMaint) ) {
                businessUnitList = businessUnitDao.getAllowedBusinessUnits( loginId, parentBu, groupList, "AM_PWADMIN" );
            }
            else{
                businessUnitList.add(parentBu);
            }
        }
        else if(!isNullorEmpty(parentBu) && !parentBu.equals(childBu)){
            businessUnitList.add(parentBu);
            businessUnitList.add(childBu);
        }
        else if(isNullorEmpty(parentBu)){
            businessUnitList.add(childBu);
        }
        
        return businessUnitList;
        
    }
    
    @Transactional
    public List<String> getRelatedBusinessUnits(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
    
        return getRelatedBusinessUnits(session, businessUnit);
    }
    
    public List<String> getRelatedBusinessUnits(Session session, String businessUnit) {
        Set<String> bus = new HashSet<>();
        
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(businessUnit, session);
        
        
        if(bu != null) {
            bus.add(bu.getBusinessUnit());
            List<String> res = businessUnitDao.getChildBusinessUnits(session, businessUnit);
            bus.addAll(res);
            String parent = bu.getParentBu();
            if(StringUtils.isNotEmpty(parent) ) {
                bus.add(parent);
                res = businessUnitDao.getChildBusinessUnits(session, parent);
                bus.addAll(res);
            }
        }
        
        List<String> response = new ArrayList<>();
        response.addAll(bus);
        
        return response;
    }
    
    public List<String> getChildBusinessUnits(Session session, String businessUnit){
        List<String> childBuList = businessUnitDao.getChildBusinessUnits(session, businessUnit);
        return childBuList;
    }
    
    public List<String> getChildBusinessUnits(String businessUnit){
        List<String> childBuList = businessUnitDao.getChildBusinessUnits(businessUnit);
        return childBuList;
    }
    
    public BusinessUnitListResponseDTO getAllBusinessUnitList() throws SQLException{
        BusinessUnitListResponseDTO response = new BusinessUnitListResponseDTO();
        List<GBusinessUnit> buObjList = businessUnitDao.getAllBusinessUnitList();
        List<BusinessUnitDTO> buList = this.convertBusinessUnitListToTreeList(buObjList, false);
        response.setBusinessUnitList(buList);
        return response;
    }

    private List<BusinessUnitDTO> convertBusinessUnitListToTreeList(List<GBusinessUnit> buObjList, Boolean userHistory) throws SQLException{
        List<BusinessUnitDTO> response = new ArrayList<>();
        if(!isNull(buObjList) && !buObjList.isEmpty() ){
            for(GBusinessUnit buObj: buObjList){
                addExtensionOfBusinessUnit(buObj);
                BusinessUnitDTO buDTO = new BusinessUnitDTO();
                PropertyHelper.copyProperties(buObj, buDTO);
                buDTO.setReportHeaderImageFromBlob(buObj.getReportHeaderImage());    
                if(buDTO.getBuIsMasterBu().equals("T") || isNullorEmpty(buDTO.getParentBu()) || buDTO.getParentBu().equals(buDTO.getBusinessUnit()) || userHistory){
                    buDTO.setParentId(null);
                }
                else{
                    buDTO.setParentId(buDTO.getParentBu());
                }
                response.add(buDTO);
            }
        }
        return response;
    }

    public void addExtensionOfBusinessUnit(GBusinessUnit businessUnit) {
        if(businessUnit.getgBusinessUnitExt() != null) {
            return;
        }
        GBusinessUnitExt gBusinessUnitExt = new GBusinessUnitExt();
        gBusinessUnitExt.setSendLaborChargingDataExt("F");
        String buTimeZoneId = businessUnitDao.getBuTimeZone(businessUnit.getBusinessUnit());
        gBusinessUnitExt.setTimeZoneId(buTimeZoneId);
        BeanUtils.copyProperties(businessUnit, gBusinessUnitExt);
        businessUnit.setgBusinessUnitExt(gBusinessUnitExt);
        gBusinessUnitExt.setgBusinessUnit(businessUnit);
    }
    
    public BusinessUnitListResponseDTO getBusinessUnitHistory(BaseRequestDTO request) throws SQLException{
        BusinessUnitListResponseDTO response = new BusinessUnitListResponseDTO();
        List<GBusinessUnit> buObjList = businessUnitDao.getBusinessUnitHistory(request.getBusinessUnit());
        List<BusinessUnitDTO> buList = this.convertBusinessUnitListToTreeList(buObjList, true);
        response.setBusinessUnitList(buList);
        return response;
    }
    
    @Transactional
    public SaveOrUpdateBusinessUnitRequestDTO saveOrUpdateBusinessUnit(SaveOrUpdateBusinessUnitRequestDTO request)throws Exception{
        SaveOrUpdateBusinessUnitRequestDTO response = new SaveOrUpdateBusinessUnitRequestDTO();
        
        GBusinessUnit reqBuObj = request.getBusinessUnitObj();
            
        GBusinessUnit buFromDb = null;
        if(request.isIsDeleting()){
            Session session = sessionFactory.getCurrentSession();
            buFromDb = businessUnitDao.getGBusinessUnit(reqBuObj.getBusinessUnit(), session);
            buFromDb.setRStatus("I");
            buFromDb.setRevisedBy(userInfo.getLoginId());
            buFromDb.setDateRevised(utilDAO.getCurrentUTCDate());
            buFromDb.setBusinessUnitRev(buFromDb.getBusinessUnitRev() + 1);
            session.saveOrUpdate(buFromDb);
        }
        else if(request.isIsUpdating()){
            Session session = sessionFactory.getCurrentSession();
            GBusinessUnit buFromDbOld = businessUnitDao.getGBusinessUnit(reqBuObj.getBusinessUnit(), session);
            
            buFromDb = new GBusinessUnit();
            String[] ignoreProperties = {"reportHeaderImage"};
            BeanUtils.copyProperties(buFromDbOld, buFromDb, ignoreProperties);
            
            BeanUtils.copyProperties(reqBuObj, buFromDb, PropertyHelper.getNullPropertyNames(reqBuObj));
            if (reqBuObj.getReportImageFilename() == null ) {
                buFromDb.setReportImageFilename(null);
                buFromDb.setReportHeaderImage(null);
            }
            if(!isNullorEmpty(reqBuObj.getSecurityGroupDefault())) {
                AcSecurityGroup securityGroupDefault = businessUnitDao.getSecurityGroup(reqBuObj.getSecurityGroupDefault(), reqBuObj.getBusinessUnit(), session);
                if(securityGroupDefault == null) {
                    response.setMessage("PLEASE_ENTER_A_VALID_SECURITY_GROUP_BEFORE_CONTINUING");
                    return response;
                }
            }
            buFromDb.setBusinessUnitRev(buFromDb.getBusinessUnitRev() + 1);
            buFromDb.setRevisedBy(userInfo.getLoginId());
            buFromDb.setDateRevised(utilDAO.getCurrentUTCDate());
            buFromDb.setGBusinessUnitPk(0);
            addBusinessUnitExtension(reqBuObj, buFromDb);
            if("T".equals(reqBuObj.getIsCommentRevised())){
                buFromDb.setHomescreenCommentsMtsn(memoService.saveMemoHtml("AC", reqBuObj.getBusinessUnit(), reqBuObj.getCommentText(), buFromDb.getHomescreenCommentsMtsn()));
            }
            buFromDbOld.setRStatus("I");
            businessUnitDao.updateBusinessUnit(session, buFromDb, request.getStrReportHeaderImage(), buFromDbOld);
            buFromDbOld.setReportHeaderImage(null);

            if ("T".equals(buFromDb.getBuIsMasterBu()) && !buFromDbOld.getControlInspectionsAtMbu().equals(buFromDb.getControlInspectionsAtMbu())) {
                List <GBusinessUnit> childBusinessUnitList = businessUnitDao.getGBusinessUnitChildren(session, buFromDb.getBusinessUnit());
                if (!isNull(childBusinessUnitList) && !childBusinessUnitList.isEmpty()) {
                    for (GBusinessUnit oldChildBu : childBusinessUnitList) {
                        if (!oldChildBu.getBusinessUnit().equals(buFromDb.getBusinessUnit())) {
                            GBusinessUnit newChildBu = new GBusinessUnit();
                            BeanUtils.copyProperties(oldChildBu, newChildBu);
                            newChildBu.setControlInspectionsAtMbu(buFromDb.getControlInspectionsAtMbu());
                            newChildBu.setBusinessUnitRev(newChildBu.getBusinessUnitRev() + 1);
                            newChildBu.setRevisedBy(userInfo.getLoginId());
                            newChildBu.setDateRevised(utilDAO.getCurrentUTCDate());
                            newChildBu.setGBusinessUnitPk(0);
                            oldChildBu.setRStatus("I");
                            addBusinessUnitExtension(oldChildBu, newChildBu);
                            businessUnitDao.updateBusinessUnit(session, newChildBu, null, oldChildBu);
                            //session.save(newChildBu);
                        }
                    }
                }
            }
            
            /**
             * This is a one-time execution at the business unit. Once the parameter is
             *  turned-on, it can't be turned-off. User get the warning before attempt.
             * When activating the Supplier management at the Site level, migrate all the
             *  data from default site to non-default sites for the following:
             *      PnCerts
             *      ProcessCodes
             *      StatChange
             *      Survey
             *      ReportSetup
             *      CommodityStatus
             *      PnStatus
             *      QicRanks
             *      DmVendorRels
             *      SupplierRecovery
             */
            if ("F".equals(buFromDbOld.getActivateSupplierBySiteCode()) && "T".equals(buFromDb.getActivateSupplierBySiteCode())) {
                //whole nine yards!
                supplierSiteMigrationService.migrateSupplierSiteData(session, reqBuObj.getBusinessUnit());
            }
        }
        else if(request.isIsCreating()){
            //TODO
            buFromDb = businessUnitDao.getMaxRevBusinessUnit(reqBuObj.getBusinessUnit());
            if(!isNull(buFromDb)){
                if(buFromDb.getRStatus().equals("A")){
                    response.setMessage("ACTIVE_DUPLICATE_BU_EXIST");
                } else{
                    response.setMessage("INACTIVE_DUPLICATE_BU_EXIST");
                }
            } else{
                this.createBusinessUnit(request);
            }
        }
        if(isNullorEmpty(response.getMessage()) && !request.isIsDeleting()){
            if (buFromDb == null) {
                buFromDb = reqBuObj;
            }
            BusinessUnitDTO buDTO = new BusinessUnitDTO();
            PropertyHelper.copyProperties(buFromDb, buDTO);
            buDTO.setReportHeaderImage(Base64.decodeBase64(request.getStrReportHeaderImage()));
            buFromDb.setReportHeaderImage(null);
//            buDTO.setReportHeaderImageFromBlob(buFromDb.getReportHeaderImage());
//            buFromDb.setReportHeaderImage(null);
            if(buDTO.getBuIsMasterBu().equals("T") || isNullorEmpty(buDTO.getParentBu()) || buDTO.getParentBu().equals(buDTO.getBusinessUnit())){
                buDTO.setParentId("0");
            } else{
                buDTO.setParentId(buDTO.getParentBu());
            }
            response.setBusinessUnitResponseObj(buDTO);
            response.setBusinessUnitObj(buFromDb);
        }
        return response;        
    }

    public void addBusinessUnitExtension(GBusinessUnit requestBusinessUnit, GBusinessUnit currentBusinessUnit) {
        GBusinessUnitExt businessUnitExt = new GBusinessUnitExt();
        if(requestBusinessUnit.getgBusinessUnitExt() != null) {
            BeanUtils.copyProperties(requestBusinessUnit.getgBusinessUnitExt(), businessUnitExt);
        }
        BeanUtils.copyProperties(currentBusinessUnit, businessUnitExt);
        setBUDefaultValuesWhenMissing(businessUnitExt);
        currentBusinessUnit.setgBusinessUnitExt(businessUnitExt);
        businessUnitExt.setgBusinessUnit(currentBusinessUnit);
    }

    private void setBUDefaultValuesWhenMissing(GBusinessUnitExt businessUnitExt) {

        businessUnitExt.setSendLaborChargingDataExt(
                businessUnitExt.getSendLaborChargingDataExt() == null ? "F" : businessUnitExt.getSendLaborChargingDataExt());
        businessUnitExt.setHostMatConsumption(
                businessUnitExt.getHostMatConsumption() == null ? "T" : businessUnitExt.getHostMatConsumption());
        businessUnitExt.setActivateAcByProgCode(
                businessUnitExt.getActivateAcByProgCode() == null ? "F" : businessUnitExt.getActivateAcByProgCode());
        businessUnitExt.setEnableExternalLink(
                businessUnitExt.getEnableExternalLink() == null ? "T" : businessUnitExt.getEnableExternalLink());
        businessUnitExt.setPrvntNonHostStepLaborChrg(
                businessUnitExt.getPrvntNonHostStepLaborChrg() == null ? "F" : businessUnitExt.getPrvntNonHostStepLaborChrg());
        businessUnitExt.setEnableEmailAgent(
                businessUnitExt.getEnableEmailAgent() == null ? "F" : businessUnitExt.getEnableEmailAgent());
        businessUnitExt.setSuppHostOrderForCompleted(isNullorEmpty(businessUnitExt.getSuppHostOrderForCompleted()) ? "F" : businessUnitExt.getSuppHostOrderForCompleted());
        businessUnitExt.setSuppHostOrderForWip(isNullorEmpty(businessUnitExt.getSuppHostOrderForWip()) ? "F" : businessUnitExt.getSuppHostOrderForWip());
    }
    
    public getToolForBuCreateRequestDTO getToolForBuCreate(BaseRequestDTO req){
        getToolForBuCreateRequestDTO response = new getToolForBuCreateRequestDTO();
        response.setToolType(businessUnitDao.getToolForBuCreate());
        return response;
    }
    
    private void createBusinessUnit(SaveOrUpdateBusinessUnitRequestDTO request) throws Exception {
        GBusinessUnit businessUnit = request.getBusinessUnitObj();
        String lData = request.getStrReportHeaderImage();
        
        Session session = sessionFactory.getCurrentSession();

        businessUnit.setIpTypeCodeDefault(getDefaultIpTypeCode());
        businessUnit.setDateRevised(utilDAO.getCurrentUTCDate());
        businessUnit.setBusinessUnitRev(1);
        businessUnit.setRevisedBy(userInfo.getLoginId());
        addBusinessUnitExtension(request.getBusinessUnitObj(), businessUnit);
        if(isNullorEmpty(businessUnit.getgBusinessUnitExt().getAgentServer())) {
            businessUnit.getgBusinessUnitExt().setAgentServer(utilService.getServerName());
        }
        if (isNullorEmpty(businessUnit.getParentBu())) {
            businessUnit.setParentBu(businessUnit.getBusinessUnit());
        } else  {
            GBusinessUnit parentBu = businessUnitDao.getGBusinessUnit(businessUnit.getParentBu());
            businessUnit.setControlInspectionsAtMbu(parentBu.getControlInspectionsAtMbu());
        }
        businessUnitHelperDao.createBusinessUnitInDb(businessUnit, lData, session);
        this.handleInsertingSecurityGroupAndPwAdmin(businessUnit, session);
        this.handleSamplingDefaultData(businessUnit, session);
        this.handleGtCriteriaData(businessUnit, session); //DDD: as discussed not needed as of now 10/19/2018
        this.handleIpModuleDefaultData(businessUnit, session);
        this.handleNcModuleDefaultData(businessUnit, session);
        this.handleRiModuleDefaultData(businessUnit, session);
        this.handleSrModuleDefaultData(businessUnit, session);
        this.handleAmModuleDefaultData(businessUnit, session);
        this.handleCaModuleDefaultData(businessUnit, session);
        this.handleSnModuleDefaultData(businessUnit, session);
        this.handleTmModuleDefaultData(businessUnit, session);
        this.handleTcmModuleDefaultData(businessUnit, session);
        if (("T".equals(businessUnit.getBuIsMasterBu())) || 
            ("F".equals(businessUnit.getBuIsMasterBu()) && isNullorEmpty(businessUnit.getParentBu()))){
            this.handleSpcModuleDefaultData(businessUnit, session);                
        }
        this.handleAgentsDefaultData(businessUnit, session, null); // TODO
        this.handleLegacyPopupData(businessUnit, session);
        this.insertDefaultDefectCode(businessUnit, session);
        this.insertDefaultOperationCodes(businessUnit, session);
        session.flush();

        String gtType = request.getGtType();
        String gtTypeBusUnit = request.getGtTypeBusUnit();

        this.handleGageAndToolSetup(session, businessUnit.getBusinessUnit(), gtType, gtTypeBusUnit);
        
        notificationTemplateDAO.insertDefaultNotificationTemplates(session, businessUnit.getBusinessUnit());
    }
    
    private void handleGageAndToolSetup(Session session, String busUnit, String typeName, String typeBusUnit) throws Exception {
        GtType gtType = null;
        List<String> buList = new ArrayList<>();
        if (StringUtils.isNotEmpty(typeName) && StringUtils.isNotEmpty(typeBusUnit)) {
            buList.add(typeBusUnit);
            gtType = gtTypeDao.getGtType(session, typeName, typeBusUnit, buList);
        } else {
            buList.add("PRD");
            gtType = gtTypeDao.getGtType(session, "DFLT", busUnit, buList);
        }
        GtType newGt;
        if ( gtType == null ) {
            newGt = gtTypeDao.defaultGtType();
        } else {
            String[] excluded = { "gtTypePk", "businessUnit", "typeRev" };
            newGt = new GtType();
            PropertyHelper.copyProperties(gtType, newGt, excluded);
        }
        newGt.setBusinessUnit(busUnit);
        newGt.setTypeRev(1);
        newGt.setWhoModified(userInfo.getLoginId());
        newGt.setRevDate(utilDAO.getCurrentUTCDate());
        newGt.setGtype("DFLT");
        gtTypeDao.saveOrUpdateGtType(session, newGt, true);
        
        String newStockRoom = newGt.getDefaultStockRoom();
        if(StringUtils.isEmpty(newStockRoom)) {
            newStockRoom = "00";
        }
        GtStockRoom newRoom = new GtStockRoom();
        newRoom.setBusinessUnit(busUnit);
        newRoom.setStockRoom(newStockRoom);
        newRoom.setStockRoomDesc("DFLT");
        newRoom.setRStatus("A");
        newRoom.setEmpNumScanOnly("F");
        gtStockRoomDAO.saveOrUpdateStockRoom(session, newRoom, userInfo.getLoginId());
        
        AcGtAccess newAccess = new AcGtAccess();
        newAccess.setBusinessUnit(busUnit);
        newAccess.setGtype(newGt.getGtype());
        newAccess.setStockRoom(newStockRoom);
        newAccess.setSecurityGroup(ADMIN_GROUP);
        newAccess.setAcGtsn(1L);
        
        gtTypeDao.saveOrUpdateAcGtAccessOnly(session, newAccess, userInfo.getLoginId());
    }
    
    private void handleInsertingSecurityGroupAndPwAdmin(GBusinessUnit businessUnitObj, Session session) throws Exception{
        String businessUnit = businessUnitObj.getBusinessUnit();
        
        AcSecurityGroup secGroup = new AcSecurityGroup(0, ADMIN_GROUP, "Administrator's Security Group", businessUnit, "T", "T", "F", "F", "D", "D", "D", "D", "D", "D", "F",  "F",  "F",  "F",  "F", "A", "T", "F", "F", "F", "F", "F", "F", "T", "T");
        AcSecurityGroupExt secExt = new AcSecurityGroupExt();
        secGroup.setAcSecurityGroupExt(secExt);
        secExt.setAcSecurityGroup(secGroup);
        
        AcModuleAccess processMenuAccess = new AcModuleAccess(0, ADMIN_GROUP, "AC", "E", 0, 318, businessUnit);
        AcModuleAccess menuItemAccess = new AcModuleAccess(0, ADMIN_GROUP, "AC", "E", 0, 321, businessUnit);
        CaPwadmin caPwadmin =  new CaPwadmin();
        AcPwadmin acPwadmin = new AcPwadmin();
        ChPwadmin chPwadmin =  new ChPwadmin();
        IpPwadmin ipPwadmin =  new IpPwadmin();
        NcPwadmin ncPwadmin =  new NcPwadmin();
        RiPwadmin riPwadmin =  new RiPwadmin();
        SnPwadmin snPwadmin =  new SnPwadmin();
        SpcPwadmin spcPwadmin =  new SpcPwadmin();
        SfePwadmin sfePwadmin =  new SfePwadmin();
        SrPwadmin srPwadmin =  new SrPwadmin();
        TmPwadmin tmPwadmin =  new TmPwadmin();
        AmPwadmin amPwadmin =  new AmPwadmin();
        DmPwadmin dmPwadmin =  new DmPwadmin();
        TcmPwadmin tcmPwadmin = new TcmPwadmin();
        ApqPwadmin apqPwadmin = new ApqPwadmin();
        FmePwadmin fmePwadmin = new FmePwadmin();
        RskPwadmin rskPwadmin = new RskPwadmin();
        CmPwadmin cmPwadmin = new CmPwadmin();
        securityGroupService.setDeafultPwadmins(caPwadmin, acPwadmin, chPwadmin, ipPwadmin, ncPwadmin, riPwadmin, snPwadmin, spcPwadmin, sfePwadmin, srPwadmin, tmPwadmin, amPwadmin, dmPwadmin, apqPwadmin, fmePwadmin, rskPwadmin, cmPwadmin, tcmPwadmin, ADMIN_GROUP, businessUnit);
        ZNextId zNextIdForGt = new ZNextId(0, "AC_GT_ACCESS", "AC_GTSN", 1, businessUnit);
        GtPwadmin gtPwadmin = new GtPwadmin(0, 1, "F", "T", "F", "F", businessUnit, "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "T", "F", "F", "F", "F", "F", "F");
        businessUnitHelperDao.saveOrUpdateObjectInDb(secGroup, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(processMenuAccess, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(menuItemAccess, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(caPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(acPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(chPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(ipPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(ncPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(riPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(snPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(spcPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(sfePwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(srPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(tmPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(amPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(dmPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(tcmPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(zNextIdForGt, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(gtPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(apqPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(fmePwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(rskPwadmin, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(cmPwadmin, session);
    }
    
    private void handleSamplingDefaultData(GBusinessUnit businessUnit, Session session) throws SQLException,Exception{
        if(businessUnit.getBusinessUnit().equalsIgnoreCase(businessUnit.getParentBu())) {
            // since we are now allowing MBU data to flow down to CBU, do not create the default records for CBU
            this.handleSamplePlanDefaultData(businessUnit, session);
        }
        businessUnitHelperDao.insertDefaultSampleLevels(session, businessUnit.getBusinessUnit());
        businessUnitHelperDao.insertDefaultStandardDeviation(session, businessUnit.getBusinessUnit());
        businessUnitHelperDao.insertDefault1916AQLSample(session, businessUnit.getBusinessUnit());
        businessUnitHelperDao.insertDefaultZ14AQLSample(session, businessUnit.getBusinessUnit());
        businessUnitHelperDao.insertDefaultSampleLetters(session, businessUnit.getBusinessUnit());
        businessUnitHelperDao.insertDefaultSampleAutoLevels(session, businessUnit.getBusinessUnit());
    }
    
    private void handleSamplePlanDefaultData(GBusinessUnit businessUnitObj, Session session) throws Exception{
        String businessUnit = businessUnitObj.getBusinessUnit();
        GSamplePlans samplePlan1 = new GSamplePlans(0, "%", businessUnit, "Percentage", Long.valueOf(1), "T", "T", "T");
        GSamplePlans samplePlan2 = new GSamplePlans(0, "F", businessUnit, "Fixed Quantity", Long.valueOf(2), "T", "T", "T");
        GSamplePlans samplePlan3 = new GSamplePlans(0, "AUTO", businessUnit, "Automatic Sampling Code", Long.valueOf(3), "T", "F", "T");
        GSamplePlans samplePlan4 = new GSamplePlans(0, "Z14", businessUnit, "ANSI/ASQC Z1.4 Sampling Procedure", Long.valueOf(4), "T", "T", "T");
        GSamplePlans samplePlan5 = new GSamplePlans(0, "1916", businessUnit, "MIL-STD 1916 Sampling Procedure", Long.valueOf(5), "T", "T", "T");
        businessUnitHelperDao.saveOrUpdateObjectInDb(samplePlan1, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(samplePlan2, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(samplePlan3, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(samplePlan4, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(samplePlan5, session);
    }
    public List<GtStatus> getDefaultGtStatusListForCreatingANewBu(String businessUnit, Date currDate) {
        List<GtStatus> defaultGtStatuses = new ArrayList<>();
        defaultGtStatuses.add(new GtStatus(0, "I", "Inactive Tool", "T", businessUnit, "T", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "IC", "Checked In from Customer", "F",businessUnit, "F", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "IE", "Checked in by Employee", "F", businessUnit, "F", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "IS", "Checked in from Supplier", "F", businessUnit, "F", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "L", "Lost Equipment", "T", businessUnit, "T", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "NEW", "New Tool", "F", businessUnit, "F", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "OC", "Checked Out To Customer", "F", businessUnit, "T", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "OE", "Checked out by Employee", "F", businessUnit, "T", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "OS", "Checked out to Supplier", "F", businessUnit, "T", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "TI", "Transferred In", "F", businessUnit, "F", "F", "F", "F", "A", "F", "system", currDate, "F"));
        defaultGtStatuses.add(new GtStatus(0, "TO", "Transferred Out", "F", businessUnit, "T", "F", "F", "F", "A", "F", "system", currDate, "F"));
        return defaultGtStatuses;
    }

    private void createDefaultGtStatus(List<GtStatus> defaultGtStatuses, Session session) throws Exception {
        for(GtStatus gtStatus : defaultGtStatuses) {
            businessUnitHelperDao.saveOrUpdateObjectInDb(gtStatus, session);
        }
    }

    public synchronized void handleDefaultGtStatusesForChildBusinessUnit(GBusinessUnit businessUnitObj, Date currDate, Session session) throws Exception {
        String parentBusinessUnit = businessUnitObj.getParentBu();
        List<GtStatus> defaultGtStatusesToCreate = getDefaultGtStatusListForCreatingANewBu(businessUnitObj.getBusinessUnit(), currDate);
        List<String> defaultStatusCodes = defaultGtStatusesToCreate.stream().map(GtStatus :: getGtStatusCode).collect(Collectors.toList());
        List<GtStatus> defaultGtStatusesFromParentBu = toolDAO.getGtStatuses(parentBusinessUnit, defaultStatusCodes);


        List<String> statusCodesFromParentBu = defaultGtStatusesFromParentBu.stream().map(GtStatus :: getGtStatusCode).collect(Collectors.toList());
        List<GtStatus> missedDefaultStatusesInParent = defaultGtStatusesToCreate.stream().filter(record -> !statusCodesFromParentBu.contains(record.getGtStatusCode())).collect(Collectors.toList());
        if(!missedDefaultStatusesInParent.isEmpty()) {
            createDefaultGtStatus(missedDefaultStatusesInParent, session);
        }
    }
    
    private void handleGtCriteriaData(GBusinessUnit businessUnitObj, Session session) throws Exception{
        Date currDate =  dateUtils.getCurrentUTCDate();
        if (!"T".equals(businessUnitObj.getBuIsMasterBu())) {
            String businessUnit = businessUnitObj.getBusinessUnit();
            ZNextId zNextIdForGtCrit = new ZNextId(0, "GT_CRITERIA", "CRIT_SN", 1, businessUnit);
            GtCalCriteria gtCrit = new GtCalCriteria(0, 1, "DFLT", "DFLT", 1, "Default",
                    "F", "F", dateUtils.getCurrentUTCDate(), businessUnitObj.getRevisedBy(),
                    "T", "T", 0L, 1L, 0L, businessUnit, "F",
                    "F", "F", "F", "F", "F", 0,
                    "F", "A", "T", "1", 0, "F",
                    0L, "F", "F", "F", "F");
            businessUnitHelperDao.saveOrUpdateObjectInDb(zNextIdForGtCrit, session);
            businessUnitHelperDao.saveOrUpdateObjectInDb(gtCrit, session);
            this.saveGtDefaultCriteriaHist(gtCrit, session);
            handleDefaultGtStatusesForChildBusinessUnit(businessUnitObj, currDate, session);
        } else {
            createDefaultGtStatus(getDefaultGtStatusListForCreatingANewBu(businessUnitObj.getBusinessUnit(), currDate), session);
        }
    }

    private void saveGtDefaultCriteriaHist(GtCalCriteria gtCalCriteria, Session session) throws Exception {
        String[] excluded = {"gtCommCritPk"}; // when updating, also update the excluded list in GtCalCriteriaSpecificCalibrationDAO.saveOrUpdate
        GtCalCriteriahst gtCommCriteriaHist = new GtCalCriteriahst();
        BeanUtils.copyProperties(gtCalCriteria, gtCommCriteriaHist, excluded);
        businessUnitHelperDao.saveOrUpdateObjectInDb(gtCommCriteriaHist, session);
    }

    private void handleTcmModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws Exception {
        String businessUnit = businessUnitObj.getBusinessUnit();
        ImSetup imSetup = new ImSetup();
        this.getDefaultTcmSetup(imSetup, businessUnit);
        businessUnitHelperDao.saveOrUpdateObjectInDb(imSetup, session);
    }
    
    private void handleIpModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws SQLException, Exception{
        String businessUnit = businessUnitObj.getBusinessUnit();
        ZNextId zNextIdForIpCrit = new ZNextId(0, "IP_CRITERIA", "CRIT_SN", 1, businessUnit);
        IpCriteria ipCriteria = new IpCriteria(0, 1, "DFLT", "DFLT", "DFLT", "DFLT", Long.valueOf(1), "Default Criteria", "F", dateUtils.getCurrentUTCDate(), businessUnitObj.getRevisedBy(), "%", "DFLT", "N", "T", "T", "T", Long.valueOf(1), Long.valueOf(100), Long.valueOf(0), "T", 0, businessUnit, "C", "A", 0, "A", "T", String.valueOf(1), 0, "F", Long.valueOf(0), "F", "F", Long.valueOf(0), "F", "F", "F", "F");
        IpType ipType = new IpType();
        this.getDefaultIpType(ipType, businessUnit);
        IpSetup ipSetup = new IpSetup();
        this.getDefaultIpSetup(ipSetup, businessUnit);
        businessUnitHelperDao.saveOrUpdateObjectInDb(zNextIdForIpCrit, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(ipCriteria, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(ipType, session);
        businessUnitHelperDao.saveOrUpdateObjectInDb(ipSetup, session);
        
    }
    
    private void handleNcModuleDefaultData(GBusinessUnit businessUnitObj, Session session){
        businessUnitHelperDao.insertDefaultNcProcessReport(session, businessUnitObj.getBusinessUnit());
    }
    
    private void handleRiModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws Exception{
        String businessUnit = businessUnitObj.getBusinessUnit();
        ZNextId zNextIdForRiCrit = new ZNextId(0, "RI_CRITERIA", "CRIT_SN", 1, businessUnit);
        businessUnitHelperDao.saveOrUpdateObjectInDb(zNextIdForRiCrit, session);
        businessUnitHelperDao.insertDefaultRiCriteria(session, businessUnit, userInfo.getLoginId());
        businessUnitHelperDao.insertDefaultRiSetup(session, businessUnit, userInfo.getLoginId());
    }
    
    private void handleSrModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws Exception{
        String businessUnit = businessUnitObj.getBusinessUnit();
        businessUnitHelperDao.insertDefaultSrSetup(session, businessUnit, userInfo.getLoginId());
    }
    
      private void handleAmModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws SQLException{
        String businessUnit = businessUnitObj.getBusinessUnit();
        businessUnitHelperDao.insertDefaultAmReports(session, businessUnit, userInfo.getLoginId());
      }
      
      
    private void handleCaModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws SQLException{
        String businessUnit = businessUnitObj.getBusinessUnit();
        businessUnitHelperDao.insertDefaultCaReports(session, businessUnit, userInfo.getLoginId());
        businessUnitHelperDao.insertDefaultCaLetters(session, businessUnit, userInfo.getLoginId());
    }
      
     private void handleSnModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws SQLException{
        String businessUnit = businessUnitObj.getBusinessUnit();
        businessUnitHelperDao.insertDefaultSnSetup(session, businessUnit, userInfo.getLoginId());
    }
     
    private void handleSpcModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws SQLException{
        String businessUnit = businessUnitObj.getBusinessUnit();
        businessUnitHelperDao.insertDefaultSpcMachines(session, businessUnit);
    }

    public void handleAgentsDefaultData(GBusinessUnit businessUnitObj, Session session, String mrpType) throws SQLException, UnknownHostException, NamingException{
        Connection conn = getConnection();
        long gAgentServersPk = getAgentServersKey(session);
        String businessUnit = businessUnitObj.getBusinessUnit();
        java.sql.Timestamp creationDate = new java.sql.Timestamp(dateUtils.getCurrentUTCDate().getTime());

        if(isNullorEmpty(mrpType)){
            businessUnitHelperDao.insertDefaultHostInfo(session, businessUnit);
        }

        if(gAgentServersPk > 0){
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.CRONS.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultCronAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.REPORTS.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultReportAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.DELTEK.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultDeltekInboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
                businessUnitHelperDao.insertDefaultDeltekOutboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.INFOR.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultInforInboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
                businessUnitHelperDao.insertDefaultInforOutboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.MANUGISTICS.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultManugisticsValidationAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
                businessUnitHelperDao.insertDefaultManugisticsAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.ORACLE.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultOracleInboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
                businessUnitHelperDao.insertDefaultOracleOutboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.SAP.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultSapInboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
                businessUnitHelperDao.insertDefaultSapOutboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.D365.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultD365InboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
                businessUnitHelperDao.insertDefaultD365OutboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType) || EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpType)) {
                businessUnitHelperDao.insertDefaultTipQaInboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
            if (isNullorEmpty(mrpType)) {
                businessUnitHelperDao.insertDefaultMsDaxInboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
                businessUnitHelperDao.insertDefaultMsDaxOutboundAgents(session, businessUnit, gAgentServersPk, conn, creationDate);
            }
        }
    }

    private void handleLegacyPopupData(GBusinessUnit businessUnitObj, Session session) throws SQLException {
        String toBusinessUnit = businessUnitObj.getBusinessUnit();
        businessUnitHelperDao.insertLegacyPopupData(session, userInfo.getBusinessUnit(), toBusinessUnit);
    }

    private void insertDefaultDefectCode(GBusinessUnit businessUnitObj, Session session) throws SQLException {
        String businessUnit = businessUnitObj.getBusinessUnit();
        if(isChildBusinessUnit(businessUnitObj)) {
            return;
        }
        businessUnitHelperDao.insertDefaultDefectCode(session, businessUnit);
    }

    private void insertDefaultOperationCodes(GBusinessUnit businessUnitObj, Session session){
        String businessUnit = businessUnitObj.getBusinessUnit();
        if(isChildBusinessUnit(businessUnitObj)) {
            return;
        }
        businessUnitHelperDao.insertDefaultOperationCodes(session, businessUnit);
    }

    private boolean isChildBusinessUnit(GBusinessUnit businessUnitObj) {
        return ("F".equals(businessUnitObj.getBuIsMasterBu()) && !businessUnitObj.getBusinessUnit().equals(businessUnitObj.getParentBu()));
    }

    private void handleTmModuleDefaultData(GBusinessUnit businessUnitObj, Session session) throws SQLException {
        String businessUnit = businessUnitObj.getBusinessUnit();
        businessUnitHelperDao.insertDefaultTmSetup(session, businessUnit, userInfo.getLoginId());
    }

    private void getDefaultTcmSetup(ImSetup imSetup, String businessUnit) throws SQLException {
        imSetup.setAllowShelfLifeExpirationEntry("F");
        imSetup.setAutoGenLabel("F");
        imSetup.setBusinessUnit(businessUnit);
        imSetup.setCommentsAttachmentGrp(0L);
        imSetup.setCommentsMtsn(0L);
        imSetup.setGtype("");
        imSetup.setLocateCodeValidate("N");
        imSetup.setMatlAllocProjectValidate("T");
        imSetup.setMatlOverConsNotifTemplate("");
        imSetup.setReqToolNum("T");
        imSetup.setRevisedBy(userInfo.getLoginId());
        imSetup.setRevisionDate(dateUtils.getCurrentUTCDate());
        imSetup.setRevision(1);
        imSetup.setStockRoom("");
        imSetup.setToolNumValidate("N");
        imSetup.setDefaultTotalQtyToAllocate("L");
    }
        
    private void getDefaultIpType(IpType ipType, String businessUnit) throws SQLException{
        ipType.setIpTypePk(0);
        ipType.setRequireStepOrder("F");
        ipType.setRequireStepOrderSub("F");
        ipType.setUseProjectToProgram("F");
        ipType.setRStatus("A");
        ipType.setAttachmentGrp(0);
        ipType.setAllowModPartRev("T");
        ipType.setUseDefIfnoCrit("T");
        ipType.setUsingNcTrace("T");
        ipType.setPreventCompleteWoNc("A");
        ipType.setAlwDtEntOnLot("F");
        ipType.setAllowNcWoMrb("F");
        ipType.setPrmptBfLblPrint("F");
        ipType.setDispLotNmbrLabl("F");
        ipType.setActivateTimeTrac("T");
        ipType.setWdsBarCode("F");
        ipType.setSaveNumInIpSpc("F");
        ipType.setEditExpirDate("F");
        ipType.setHoldOpenInMrb("F");
        ipType.setGageValidate("O");
        ipType.setFaiProcessType("S");
        ipType.setFirstReceipt("F");
        ipType.setForceFiIfFirst("F");
        ipType.setNotifyFai("T");
        ipType.setActivateFaiRslt("T");
        ipType.setPnValidate("O");
        ipType.setOperationValidate("O");
        ipType.setPcValidate("O");
        ipType.setPartgroupValidate("O");
        ipType.setProjectValidate("O");
        ipType.setLockWorkSupervisorFld("F");
        ipType.setWorkSupervisorValidate("O");
        ipType.setWoValidate("O");
        ipType.setWcValidate("O");
        ipType.setFactoryValidate("O");
        ipType.setWarehouseValidate("O");
        ipType.setReqResultText("N");
        ipType.setReqPassFail("M");
        ipType.setAlwPfEdAftMeas("P");
        ipType.setDispIpNcBthHst("B");
        ipType.setStatusRequired("T");
        ipType.setPrvntInspCmplt("T");
        ipType.setPrvntCmpltOnNcr("T");
        ipType.setLabelPrompt("F");
        ipType.setLabelSn(Long.valueOf(0));
        ipType.setCheckPartRev("F");
        ipType.setLockProcessCode("F");
        ipType.setEditPn("T");
        ipType.setEditProject("T");
        ipType.setEditContract("T");
        ipType.setContractValidate("O");
        ipType.setProgramValidate("O");
        ipType.setLocationValidate("O");
        ipType.setUseSerialFromSn("T");
        ipType.setAllowDefectCode("T");
        ipType.setUseDefectLocRel("F");
        ipType.setUseProcessToDefect("F");
        ipType.setCritInstToNc("T");
        ipType.setRequireSerialMeasurements("T");
        ipType.setForceWoSn("T");
        ipType.setCritInstHeaderToNc("T");
        ipType.setCritRmrkToNc("T");
        ipType.setCritRmrkHeaderToNc("T");
        ipType.setAllowCauseCode("T");
        ipType.setCheckForOpenNc("M");
        ipType.setWarnIpCantComplete("T");
        ipType.setEnableConfigUpdate("T");
        ipType.setAddPageFooter("F");
        ipType.setAddPageHeader("F");
        ipType.setPageHeaderMtsn(Long.valueOf(0));
        ipType.setPageFooterMtsn(Long.valueOf(0));
        ipType.setCommentsMtsn(Long.valueOf(0));
        ipType.setLockInspectedBy("F");
        ipType.setCreateSnTransRecord("T");
        ipType.setCreateTraceableTransRecord("T");
        ipType.setCreateWorkorderTransRecord("T");
        ipType.setDefaultReportLayout("S");
        ipType.setCommCodeValidate("O");
        ipType.setHostOrderNumValidate("O");
        ipType.setPlannerValidate("O");
        ipType.setManProcessRefValidate("O");
        ipType.setSupplierPartNumValidate("O");
        ipType.setManPartNumValidate("O");
        ipType.setFracasIdValidate("O");
        ipType.setProductGroupValidate("O");
        ipType.setProductSubGroupValidate("O");
        ipType.setActivateSupersededParts("F");
        ipType.setDefPassCritFaiComplete("F");
        ipType.setPrevFailCritFaiComplete("F");
        ipType.setActivateFaiButton("F");
        ipType.setReqInspectRemarkAttach("F");
        ipType.setRNmbrValidate("N");
        ipType.setFilterOpcodeFindForm("F");
        ipType.setActivateCompReplacement("F");
        ipType.setDefaultManProcRefToWo("F");
        ipType.setSalesOrdNumValidate("O");
        ipType.setSalesOrdLineNumValidate("O");
        ipType.setFirstArticleKeyRel("O");
        ipType.setFrcCmpltLotPop("F");
        ipType.setTypeLotPopup("N");
        ipType.setFrcDefectCodeFailCrit("M");
        ipType.setNoCritCmnt1("No Inspection Criteria exist for this receipt");
        ipType.setNoCritCmnt2("please contact your Supervisor");
        ipType.setDfltCritStatusOnPass("COMP");
        ipType.setDfltCritStatusOnFail("FAIL");
        ipType.setCritAutoSaveFreq(Long.valueOf(1));
        ipType.setSpecGrpOrd(Long.valueOf(1));
        ipType.setCommGrpOrd(Long.valueOf(1));
        ipType.setOperationGrpOrd(Long.valueOf(1));
        ipType.setPgrpGrpOrd(Long.valueOf(1));
        ipType.setProcessGrpOrd(Long.valueOf(1));
        ipType.setDfltNewInspType("L");
        ipType.setCountry("USA");
        ipType.setTypeCode(getDefaultIpTypeCode());
        ipType.setBusinessUnit(businessUnit);
        ipType.setTypeRev(1);
        ipType.setTypeDesc("Default Inspection Type");
        ipType.setTypeOrder(Long.valueOf(1));
        ipType.setRevisionDate(dateUtils.getCurrentUTCDate());
        ipType.setRevisedBy("system");
        ipType.setLockManProcRef("F");
        
    }

    private String getDefaultIpTypeCode() {
        return "DEFAULT";
    }
    
    
    private void getDefaultIpSetup(IpSetup ipSetup, String businessUnit) throws SQLException{
        ipSetup.setIpSetupPk(0);
        ipSetup.setIpsetupSn(1);
        ipSetup.setIgnorePartRev("T");
        ipSetup.setRevisionDate(dateUtils.getCurrentUTCDate());
        ipSetup.setRevisedBy("system");
        ipSetup.setDfltKeyValue("N/A");
        ipSetup.setSkipCoOfOrigin("F");
        ipSetup.setSampMthdDflt("%");
        ipSetup.setDfltFirstarticle("T");
        ipSetup.setDfltLotByLot("T");
        ipSetup.setDfltRework("F");
        ipSetup.setDfltEngineering("F");
        ipSetup.setZ14StopSampling("T");
        ipSetup.setZ14NumStopSamp(10);
        ipSetup.setZ14InitSampLvl("Z14N");
        ipSetup.setLockoutZCritAql("T");
        ipSetup.setCommentsMtsn(Long.valueOf(0));
        ipSetup.setAttachmentGrp(0);
        ipSetup.setBusinessUnit(businessUnit);
        ipSetup.setReqCritApproval("F");
        ipSetup.setReqApprovalDiff("F");
        ipSetup.setActivateIpOffline("F");
        ipSetup.setPnValidate("O");
        ipSetup.setOperationValidate("O");
        ipSetup.setPartgroupValidate("O");
        ipSetup.setPcValidate("O");
        ipSetup.setToolNumbersEntered("N");
        ipSetup.setLockoutZCritInspLevel("T");
        ipSetup.setReqNewCritReadyAppr("F");
        ipSetup.setSkipactive("F");
        ipSetup.setEnableIpCriteriaImport("F");
        ipSetup.setAutoExpCritInstr("F");
        ipSetup.setInclIpSpecCritInSfe("T");
    }

    public String getValidParentBu(GBusinessUnit gBusinessUnit){
        return !isNullorEmpty(gBusinessUnit.getParentBu()) ? gBusinessUnit.getParentBu() : gBusinessUnit.getBusinessUnit();
    }

    /**
     * Gets a database connection from the connection pool
     * NOTE: Caller is responsible for closing this connection when done
     */
    private Connection getConnection() throws SQLException, UnknownHostException, NamingException{
        Connection conn = null;
        InitialContext ctx = null;
        try {
            ctx = new InitialContext();
            Object dsObj = ctx.lookup("java:comp/env/jdbc/tipqa");
            DataSource dataSourceObj = (DataSource) dsObj;
            conn = dataSourceObj.getConnection();
        }
        catch (NamingException ex) {
            Logger.getLogger(BusinessUnitService.class.getName()).log(Level.SEVERE, null, ex);
            throw ex; // Re-throw so caller knows connection wasn't obtained
        }
        finally {
            if (ctx != null) {
                try {
                    ctx.close();
                } catch (NamingException e) {
                    // Just log, don't throw as connection might still be valid
                    Logger.getLogger(BusinessUnitService.class.getName()).log(Level.WARNING, 
                        "Error closing InitialContext", e);
                }
            }
        }

        return conn;
    }

    private long getAgentServersKey(Session session)  throws SQLException, UnknownHostException, NamingException{
        String serverName = InetAddress.getLocalHost().getHostName();
        long gAgentServersPk = 0;
        if(serverName != null && serverName.trim().length() > 0) {
            gAgentServersPk = businessUnitHelperDao.insertAgentServer(session, serverName);
        }

        return gAgentServersPk;
    }
    
    public List<String> getBuListWithEditViewAccessMenuItems(List<String> draftBusinessUList, String loginId, String module, String menuItem) {
        List<String> businessUList = new ArrayList<String>(Arrays.asList(draftBusinessUList.get(0)));
        MenuItemAccessMapRequestDTO req = new MenuItemAccessMapRequestDTO();
        req.setLoginId(loginId);
        req.setModules(new ArrayList<String>(Arrays.asList(module)));

        for (String bu : draftBusinessUList) {
            req.setBusinessUnit(bu);
            MenuItemAccessMapResponseDTO menuItemAccess = userService.getMenuItemAccessMap(req);

            if(!isNull(menuItemAccess.getMenuAccessMap()) && menuItemAccess.getMenuAccessMap().containsKey(menuItem)) {
                businessUList.add(bu);
            }
        }
        return businessUList;
    }

    @Transactional
    public List<String> getSiblingBusinessUnits(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getSiblingBusinessUnits(session, businessUnit);
    }

    public List<String> getSiblingBusinessUnits(Session session, String businessUnit) {
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit, session);
        List<String> siblingBusinessUnits = new ArrayList<>();

        if (gBusinessUnit != null) {
            if (gBusinessUnit.getParentBu() == null || gBusinessUnit.getBusinessUnit().equals(gBusinessUnit.getParentBu())) {
                siblingBusinessUnits.add(gBusinessUnit.getBusinessUnit());
            } else {
                // This is a Child Business Unit, get all child business units within the associated Master Business Unit
                List<GBusinessUnit> childBusinessUnits = businessUnitDao.getGBusinessUnitChildren(session, gBusinessUnit.getParentBu());
                for (GBusinessUnit childBu : childBusinessUnits) {
                    // Include all child business units but exclude the Master Business Unit
                    if (!childBu.getBusinessUnit().equals(gBusinessUnit.getParentBu())) {
                        siblingBusinessUnits.add(childBu.getBusinessUnit());
                    }
                }
            }
        }

        return siblingBusinessUnits;
    }
}

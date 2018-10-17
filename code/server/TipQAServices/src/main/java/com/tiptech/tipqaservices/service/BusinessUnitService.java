// LINT_TAG E92F2B6D982015368681B83D18F8A3DF004A13823579F750DB930B24E95476C4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GSampleLetters;
import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.BusinessUnitDTO;
import com.tiptech.tipqaservices.dto.BusinessUnitListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateBusinessUnitRequestDTO;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Set;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
@Service(value = "BusinessUnitService")
@Scope("singleton")
public class BusinessUnitService {
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
    @Autowired
    private SecurityGroupService securityGroupService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private SessionFactory sessionFactory;
    
     /* If current BU is MBU then return MBU. If current BU is CBU then return CBU and its MBU*/
    public List<String> getBusinessUnitList(String childBusinessUnit){
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(childBusinessUnit);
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
    public List<String> getChildrenOrParentBusinessUnits(String businessUnit) {
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(businessUnit);
        String allowQueryLbuCodeMaint = userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint();
        List<String> businessUnitList = new ArrayList<>();
        if (gBusinessUnit.getParentBu() != null) {
            if (gBusinessUnit.getBusinessUnit().compareTo(gBusinessUnit.getParentBu()) == 0) {
                if("T".equals(allowQueryLbuCodeMaint)){
                    List<GBusinessUnit> childBusinessUnits = businessUnitDao.getGBusinessUnitChildren(gBusinessUnit.getParentBu());
                    for (GBusinessUnit bu : childBusinessUnits) {
                    businessUnitList.add(bu.getBusinessUnit());
                    }
                }else{
                    businessUnitList.add(gBusinessUnit.getParentBu());
                }
                
            } else {
                businessUnitList.add(gBusinessUnit.getBusinessUnit());
                businessUnitList.add(gBusinessUnit.getParentBu());
            }
        } else {
            businessUnitList.add(gBusinessUnit.getBusinessUnit());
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
    
    public List<String> getChildBusinessUnits(String businessUnit){
        List<String> childBuList = businessUnitDao.getChildBusinessUnits(businessUnit);
        return childBuList;
    }
    
    public BusinessUnitListResponseDTO getAllBusinessUnitList() throws SQLException{
        BusinessUnitListResponseDTO response = new BusinessUnitListResponseDTO();
        List<GBusinessUnit> buObjList = businessUnitDao.getAllBusinessUnitList();
        List<BusinessUnitDTO> buList = this.convertBusinessUnitListToTreeList(buObjList);
        response.setBusinessUnitList(buList);
        return response;
    }
    
    private List<BusinessUnitDTO> convertBusinessUnitListToTreeList(List<GBusinessUnit> buObjList) throws SQLException{
        List<BusinessUnitDTO> response = new ArrayList<>();
        if(!isNull(buObjList) && !buObjList.isEmpty() ){
            for(GBusinessUnit buObj: buObjList){
                BusinessUnitDTO buDTO = new BusinessUnitDTO();
                PropertyHelper.copyProperties(buObj, buDTO);
                buDTO.setReportHeaderImageFromBlob(buObj.getReportHeaderImage());    
                if(buDTO.getBuIsMasterBu().equals("T") || isNullorEmpty(buDTO.getParentBu()) || buDTO.getParentBu().equals(buDTO.getBusinessUnit())){
                    buDTO.setParentId(String.valueOf(0));
                }
                else{
                    buDTO.setParentId(buDTO.getParentBu());
                }
                response.add(buDTO);
            }
        }
        return response;
    }
    
    public SaveOrUpdateBusinessUnitRequestDTO saveOrUpdateBusinessUnit(SaveOrUpdateBusinessUnitRequestDTO request)throws Exception{
        SaveOrUpdateBusinessUnitRequestDTO response = new SaveOrUpdateBusinessUnitRequestDTO();
        GBusinessUnit buFromDb = null;
        if(request.isIsUpdating()){
            buFromDb = businessUnitDao.getGBusinessUnit(request.getBusinessUnitObj().getBusinessUnit());
            BeanUtils.copyProperties(request.getBusinessUnitObj(), buFromDb,PropertyHelper.getNullPropertyNames(request.getBusinessUnitObj()));
            buFromDb.setBusinessUnitRev(buFromDb.getBusinessUnitRev() + 1);
            buFromDb.setRevisedBy(userInfo.getLoginId());
            buFromDb.setDateRevised(dateUtils.getCurrentDBDate());
            if("T".equals(request.getBusinessUnitObj().getIsCommentRevised())){
                buFromDb.setHomescreenCommentsMtsn(memoService.saveMemoHtml("AC", request.getBusinessUnitObj().getBusinessUnit(), request.getBusinessUnitObj().getCommentText(), request.getBusinessUnitObj().getHomescreenCommentsMtsn()));
            }
            GBusinessUnit buFromDbOld = businessUnitDao.getGBusinessUnit(request.getBusinessUnitObj().getBusinessUnit());
            buFromDbOld.setRStatus("I");
            businessUnitDao.updateBusinessUnit(buFromDb, buFromDbOld);
            
        }
        else if(request.isIsCreating()){
            //TODO
            buFromDb = businessUnitDao.getGBusinessUnit(request.getBusinessUnitObj().getBusinessUnit());
            if(!isNull(buFromDb)){
                if(buFromDb.getRStatus().equals("A")){
                    response.setMessage("ACTIVE_DUPLICATE_BU_EXIST");
                }
                else{
                    response.setMessage("INACTIVE_DUPLICATE_BU_EXIST");
                }
            }
            else{
//                this.createBusinessUnit(request.getBusinessUnitObj());
            }
        }
        if(isNullorEmpty(response.getMessage())){
//            if("T".equals(request.getNcType().getIsCommentRevised())){
//                request.getNcType().setCommentsMtsn(memoService.saveMemoHtml("NC", request.getNcType().getBusinessUnit(), request.getNcType().getCommentText(), request.getNcType().getCommentsMtsn()));
//            }
//            NcType savedNcType = ncTypeDAO.saveOrUpdateNcType(request.getNcType(), request.isNewNcType());
            BusinessUnitDTO buDTO = new BusinessUnitDTO();
            PropertyHelper.copyProperties(buFromDb, buDTO);
            buDTO.setReportHeaderImageFromBlob(buFromDb.getReportHeaderImage());
            response.setBusinessUnitResponseObj(buDTO);
        }
        return response;        
    }
    
    private void createBusinessUnit(GBusinessUnit businessUnit) throws Exception{
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try {
            businessUnit.setDateRevised(dateUtils.getCurrentDBDate());
            businessUnit.setBusinessUnitRev(1);
            businessUnit.setRevisedBy(userInfo.getLoginId());
            businessUnitDao.saveOrUpdateObjectInDb(businessUnit, session);
            this.handleInsertingSecurityGroupAndPwAdmin(businessUnit, session);
            this.handleInsertingMiscData(businessUnit, session);
            this.handleGtCriteriaData(businessUnit, session);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    private void handleInsertingSecurityGroupAndPwAdmin(GBusinessUnit businessUnitObj, Session session) throws Exception{
        String businessUnit = businessUnitObj.getBusinessUnit();
        AcSecurityGroup secGroup = new AcSecurityGroup(0, "SUPERUSER", "Administrator's Security Group", businessUnit, "T", "T", "F", "F", "D", "D", "D", "D", "D", "D", "F",  "F",  "F",  "F",  "F", "A", "T", "F", "F", "F", "F", "F", "F", "T", "T");
        CaPwadmin caPwadmin = null;
        AcPwadmin acPwadmin = null;
        ChPwadmin chPwadmin = null;
        IpPwadmin ipPwadmin = null;
        NcPwadmin ncPwadmin = null;
        RiPwadmin riPwadmin = null;
        SnPwadmin snPwadmin = null;
        SpcPwadmin spcPwadmin = null;
        SfePwadmin sfePwadmin = null;
        SrPwadmin srPwadmin = null;
        TmPwadmin tmPwadmin = null;
        AmPwadmin amPwadmin = null;
        DmPwadmin dmPwadmin = null;
        securityGroupService.setDeafultPwadmins(caPwadmin, acPwadmin, chPwadmin, ipPwadmin, ncPwadmin, riPwadmin, snPwadmin, spcPwadmin, sfePwadmin, srPwadmin, tmPwadmin, amPwadmin, dmPwadmin, "SUPERUSER", businessUnit);
        ZNextId zNextIdForGt = new ZNextId(0, "AC_GT_ACCESS", "AC_GTSN", 1, businessUnit);
        GtPwadmin gtPwadmin = new GtPwadmin(0, 1, "F", "T", "F", "F", businessUnit, "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "T", "F", "F", "F", "F");
        businessUnitDao.saveOrUpdateObjectInDb(secGroup, session);
        businessUnitDao.saveOrUpdateObjectInDb(caPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(acPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(chPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(ipPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(ncPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(riPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(snPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(spcPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(sfePwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(srPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(tmPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(amPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(dmPwadmin, session);
        businessUnitDao.saveOrUpdateObjectInDb(zNextIdForGt, session);
        businessUnitDao.saveOrUpdateObjectInDb(gtPwadmin, session);
    }
    
    private void handleInsertingMiscData(GBusinessUnit businessUnitObj, Session session) throws Exception{
        String businessUnit = businessUnitObj.getBusinessUnit();
        GSamplePlans samplePlan1 = new GSamplePlans(0, "%", businessUnit, "Percentage", new Long(1), "T", "T", "T");
        GSamplePlans samplePlan2 = new GSamplePlans(0, "F", businessUnit, "Fixed Quantity", new Long(2), "T", "T", "T");
        GSamplePlans samplePlan3 = new GSamplePlans(0, "AUTO", businessUnit, "Automatic Sampling Code", new Long(3), "T", null, "T");
        GSamplePlans samplePlan4 = new GSamplePlans(0, "Z14", businessUnit, "ANSI/ASQC Z1.4 Sampling Procedure", new Long(4), "T", "T", "T");
        GSamplePlans samplePlan5 = new GSamplePlans(0, "1916", businessUnit, "MIL-STD 1916 Sampling Procedure", new Long(5), "T", "T", "T");
        GAqlSample aqlsample1 = new GAqlSample(0, new BigDecimal(0.01), "A", "Z14N", new Long(1250), new Long(0), "A", businessUnit, "T");
        GAqlSample aqlsample2 = new GAqlSample(0, new BigDecimal(0.01), "B", "Z14N", new Long(1250), new Long(0), "A", businessUnit, "T");
        GAqlSample aqlsample3 = new GAqlSample(0, new BigDecimal(0.01), "C", "Z14N", new Long(1250), new Long(0), "A", businessUnit, "T");
        GAqlSample aqlsample4 = new GAqlSample(0, null, "A", "1916-I", new Long(5), new Long(0), "A", businessUnit, "T", "A");
        GAqlSample aqlsample5 = new GAqlSample(0, null, "B", "1916-I", new Long(6), new Long(0), "A", businessUnit, "T", "A");
        GAqlSample aqlsample6 = new GAqlSample(0, null, "C", "1916-I", new Long(8), new Long(0), "A", businessUnit, "T", "A");
        GSampleLevels sampleLevel1 = new GSampleLevels(0, "Z14S1", "Z1.4 Special Inspection Level S1", businessUnit, "T", "Z14");
        GSampleLevels sampleLevel2 = new GSampleLevels(0, "Z14S2", "Z1.4 Special Inspection Level S2", businessUnit, "T", "Z14");
        GSampleLevels sampleLevel3 = new GSampleLevels(0, "Z14S3", "Z1.4 Special Inspection Level S3", businessUnit, "T", "Z14");
        GSampleLevels sampleLevel4 = new GSampleLevels(0, "1916-I", "MIL-STD_1916 VL I", businessUnit, "T", "1916");
        GSampleLevels sampleLevel5 = new GSampleLevels(0, "1916-II", "MIL-STD_1916 VL II", businessUnit, "T", "1916");
        GSampleLevels sampleLevel6 = new GSampleLevels(0, "1916-III", "MIL-STD_1916 VL III", businessUnit, "T", "1916");
        GSampleLetters sampleLetter1 =  new GSampleLetters(0, "Z14S1", "A", new Long(8), "A", businessUnit, "T");
//        GSampleLetters sampleLetter2 =  new GSampleLetters(0, "Z14S1", "A", new Long(8), "A", businessUnit, "T");
        GSampleLetters sampleLetter3 =  new GSampleLetters(0, "Z14S1", "A", new Long(25), "A", businessUnit, "T");
        GSampleLetters sampleLetter4 =  new GSampleLetters(0, "1916-I", "A", new Long(2), "A", businessUnit, "T");
        GAutoLevel autoLevel1 = new GAutoLevel(0, "Z14R", "ANSI/ASQC Z1.4 Reduced Sample Plan", 3, "Z14R", null, null, null, businessUnit, "T", "Z1.4");
//        GAutoLevel autoLevel2 = new GAutoLevel(0, "Z14R", "ANSI/ASQC Z1.4 Reduced Sample Plan", 3, "Z14R", null, null, null, businessUnit, "T", "Z1.4");
        GAutoLevel autoLevel3 = new GAutoLevel(0, "Z14T", "ANSI/ASQC Z1.4 Tightened Sample Plan", 1, "Z14T", null, null, null, businessUnit, "T", "Z1.4");
//        GStandardDeviation stdDev1 = new GStandardDeviation
        businessUnitDao.saveOrUpdateObjectInDb(samplePlan1, session);
        businessUnitDao.saveOrUpdateObjectInDb(samplePlan2, session);
        businessUnitDao.saveOrUpdateObjectInDb(samplePlan3, session);
        businessUnitDao.saveOrUpdateObjectInDb(samplePlan4, session);
        businessUnitDao.saveOrUpdateObjectInDb(samplePlan5, session);
        businessUnitDao.saveOrUpdateObjectInDb(aqlsample1, session);
        businessUnitDao.saveOrUpdateObjectInDb(aqlsample2, session);
        businessUnitDao.saveOrUpdateObjectInDb(aqlsample3, session);
        businessUnitDao.saveOrUpdateObjectInDb(aqlsample4, session);
        businessUnitDao.saveOrUpdateObjectInDb(aqlsample5, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLevel1, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLevel2, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLevel3, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLevel4, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLevel5, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLevel6, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLetter1, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLetter3, session);
        businessUnitDao.saveOrUpdateObjectInDb(sampleLetter4, session);
        businessUnitDao.saveOrUpdateObjectInDb(autoLevel1, session);
        businessUnitDao.saveOrUpdateObjectInDb(autoLevel3, session);
    }
    
    
    private void handleGtCriteriaData(GBusinessUnit businessUnitObj, Session session) throws SQLException{
        String businessUnit = businessUnitObj.getBusinessUnit();
        ZNextId zNextIdForGtCrit = new ZNextId(0, "GT_CRITERIA", "CRIT_SN", 1, businessUnit);
        GtCalCriteria gtCrit = new GtCalCriteria(0, 1, "DFLT", "DFLT", 1, "Default", "F", "F", dateUtils.getCurrentDBDate(), businessUnitObj.getRevisedBy(), "T", "T", new Long(0), new Long(1), new Long(0), businessUnit, "F", "F", "F", "F", "F", "F", 0, "F", "A", "T", "1", 0, "F", new Long(0), "F", "F", "F");
//        GtCalCriteriahist gtCritHist =  new GtCalCriteriahist
        ZNextId zNextIdForIpCrit = new ZNextId(0, "IP_CRITERIA", "CRIT_SN", 1, businessUnit);
        IpCriteria ipCriteria = new IpCriteria(0, 1, "DFLT", "DFLT", "DFLT", "DFLT", new Long(1), "Default Criteria", "F", dateUtils.getCurrentDBDate(), businessUnitObj.getRevisedBy(), "%", "DFLT", "N", "T", "T", "T", new Long(1), new Long(100), new Long(0), "T", 0, businessUnit, "C", "A", 0, "A", "T", String.valueOf(1), 0, "F", new Long(0), "F", "F", new Long(0), "F", "F");
    }

}

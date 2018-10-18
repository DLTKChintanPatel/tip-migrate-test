// LINT_TAG A5420CC26F096DCBD7883988D98DA9C549672BCDC5C83DB7FA84E8221F524242
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.getToolForBuCreateRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.BusinessUnitDTO;
import com.tiptech.tipqaservices.dto.BusinessUnitListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateBusinessUnitRequestDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Set;
import org.apache.maven.shared.utils.StringUtils;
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
    private DateUtils dateUtils;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private UserInfo userInfo;
    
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
            businessUnitDao.saveOrUpdateBusinessUnit(buFromDb, buFromDbOld, false);
            
        }
        else if(request.isIsCreating()){
            //TODO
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
    
    public getToolForBuCreateRequestDTO getToolForBuCreate(BaseRequestDTO req){
        getToolForBuCreateRequestDTO response = new getToolForBuCreateRequestDTO();
        response.setToolType(businessUnitDao.getToolForBuCreate());
        return response;
    }

}

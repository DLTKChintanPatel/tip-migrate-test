package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GetNcTypeToNcProcessReportTypeResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.ApprGroupsListResponseDTO;
import com.tiptech.tipqaservices.dto.ApprGroupsRequestDTO;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.ApprovalGroupService;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UserService;
import java.util.HashSet;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Set;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

/**
 *
 * @author Ryali
 */

@Service( value = "DMCategoryService" )
@Scope( "singleton" )
public class DMCategoryService {
    
    
    final static Logger logger = LogManager.getLogger(ApprovalGroupService.class);
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private DMCategoryDAO dmCategoryDAO;
    
    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;
    
    @Autowired
    private AccessControlDAO accessControlDao;
    
    
    
    public ResultDTO updateDMCategory(DMCategoryRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        DmCategory dmCategory = null;
        boolean isNew = false;
        if(req.getDmCategoryPk()!=0){
            dmCategory = dmCategoryDAO.getDMCategory(buList, req.getDmCategoryPk(), "A");
        }else{
            dmCategory = dmCategoryDAO.getDMCategory(buList, req.getDmCategoryPk(), null);
        }
        if (dmCategory == null) {
            dmCategory = new DmCategory();
            PropertyHelper.copyProperties(req, dmCategory);
            isNew = true;
        } else {
            dmCategory.setDmCategory(req.getDmCategory());
            dmCategory.setDmCategoryDesc(req.getDmCategoryDesc());
//            if(req.getForceLoginidUse() != null) {
//                dmCategory.setDmCategoryDesc(req.getDmCategoryDesc());
//            }
            
        }

        if(req.getRStatus() == null || isNew) {
            dmCategory.setRStatus("A");
        } else if(req.getRStatus() != null) {
            dmCategory.setRStatus(req.getRStatus());
        }
        
        if(req.getAppliesToDmViewer()== null || isNew) {
            dmCategory.setAppliesToDmViewer("F");
        } else if(req.getAppliesToDmViewer() != null) {
            dmCategory.setAppliesToDmViewer(req.getAppliesToDmViewer());
        }
        
        boolean res = dmCategoryDAO.saveDMCategory(dmCategory, isNew);

        response.setSuccess(res);
        return response;
    }
    
     /**
     * This method returns the list of login id's that need email notification.
     *
     * @param moduleName
     * @param emailType
     * @param buList
     * @param approvalGrpOrLoginId
     * @return
     */
    public Set<String> getLoginIdsForNotification ( EnumTypes.MODULE_NAME moduleName, EnumTypes.EMAIL_TYPE emailType, List<String> buList, String approvalGrpOrLoginId ) {
        Set<String> emailAddressesToNotify = new HashSet<>();

        if ( moduleName != null && emailType != null && buList != null && approvalGrpOrLoginId != null ) {

            List<GApprGroupsToLoginRel> approvalGroupsToLoginIdRelation = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords( approvalGrpOrLoginId, buList, moduleName.toString(), null );
            if ( approvalGroupsToLoginIdRelation != null && approvalGroupsToLoginIdRelation.size() > 0 ) {
                /**
                 * Logic to handle approval groups
                 */
                for ( GApprGroupsToLoginRel apprGroupsToLoginRelation : approvalGroupsToLoginIdRelation ) {
                    switch ( emailType ) {
                        case WARN_USER:
                        case ASSIGN:
                            if ( "T".equals( apprGroupsToLoginRelation.getUseAsPrimary() ) ) {
                                String loginIdToNotify = getLoginIdToNotify( moduleName, apprGroupsToLoginRelation.getLoginid() );
                                if ( loginIdToNotify != null ) {
                                    emailAddressesToNotify.add( loginIdToNotify );
                                }
                            }
                            break;
                        case APPROVALS:
                            if ( "T".equals( apprGroupsToLoginRelation.getAppliesToApprovals() ) ) {
                                String loginIdToNotify = getLoginIdToNotify( moduleName, apprGroupsToLoginRelation.getLoginid() );
                                if ( loginIdToNotify != null ) {
                                    emailAddressesToNotify.add( loginIdToNotify );
                                }
                            }
                            break;
                        case ESCALATION:
                            if ( "T".equals( apprGroupsToLoginRelation.getUseAsEscalation() ) ) {
                                String loginIdToNotify = getLoginIdToNotify( moduleName, apprGroupsToLoginRelation.getLoginid() );
                                if ( loginIdToNotify != null ) {
                                    emailAddressesToNotify.add( loginIdToNotify );
                                }
                            }
                            break;
                        default:
                            throw new IllegalStateException( "Unsupported email type :" + emailType );

                    }
                }

            } else {
                /**
                 * Logic to handle login id
                 */
                String loginIdToNotify = getLoginIdToNotify( moduleName, approvalGrpOrLoginId );
                if ( loginIdToNotify != null ) {
                    emailAddressesToNotify.add( loginIdToNotify );
                }
            }

        }
        return emailAddressesToNotify;
    }
    
    private String getLoginIdToNotify ( EnumTypes.MODULE_NAME moduleName, String loginIdToCheckForNotification ) {
        AcIds acidsRec = businessUnitDAO.getAcIds( loginIdToCheckForNotification );
        String loginIdToNotify = null;
        if ( acidsRec != null ) {
            switch ( moduleName ) {
                case AM:
                    if ( "T".equals( acidsRec.getReceiveAmEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case CA:
                    if ( "T".equals( acidsRec.getReceiveCaEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case NC:
                    if ( "T".equals( acidsRec.getReceiveNcEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case RI:
                case SI:
                    if ( "T".equals( acidsRec.getReceiveRiEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                case DM:
                    if ( "T".equals( acidsRec.getReceiveDmEmail() ) ) {
                        loginIdToNotify = loginIdToCheckForNotification;
                    }
                    break;
                default:
                    throw new IllegalStateException( "Unsupported module name :" + moduleName.toString() );

            }

        }
        return loginIdToNotify;
    }
    
    public DMCategoryListResponseDTO getDmCategory(DMCategoryRequestDTO req) {
        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        String rstat = req.getRStatus();
        if(StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<DmCategory> result = dmCategoryDAO.getDMCategory(buList, req.getDmCategory(), req.getDmCategoryDesc(), req.getAppliesToDmViewer(), rstat);

        response.setDmCategoryList(result);
        
        return response;
    }
    
    public DMCategoryListResponseDTO deleteDMCategoryRecord(DMCategoryRequestDTO request) throws Exception{
        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();
        
        List<DmCategory> dmCategoryList = dmCategoryDAO.deleteDmCategory(request.getDmCategoryPk());
        if(!isNull(dmCategoryList) && !dmCategoryList.isEmpty()){
            
          response.setDmCategoryList(dmCategoryList);
            
        }
           
        return response;
    }
    
    public DMCategoryListResponseDTO getDmCategoryList(){
        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();
        List<DmCategory> dmCategoryList = dmCategoryDAO.getDMCategoryList();
        response.setDmCategoryList(dmCategoryList);
        return response;
    }
}

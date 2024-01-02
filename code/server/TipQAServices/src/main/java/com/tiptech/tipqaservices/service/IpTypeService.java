// LINT_TAG F898B40B9065F1EFAC3961B83865693478D74D07CB738787880B35ED2CDFEBD0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.IpTypeDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.domain.IpTypeExt;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.IpTypeBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpTypeSaveDeleteRequestDTO;
import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 *
 * @author Dhaivat
 */

@Service( value = "IpTypeService" )
@Scope( "singleton" )
public class IpTypeService {
    
    @Autowired
    private IpTypeDAO ipTypeDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtil;
    
    @Autowired
    private MemoService memoService;

    @Autowired
    private ZGlobalIdDAO zGlobalIdDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    public IpTypeSaveDeleteRequestDTO saveDeleteIpTypeRecord(IpTypeSaveDeleteRequestDTO request) throws Exception {
        IpType requestData = request.getIpTypeRecord();
        IpType ipType = null;
        long ipTypePk = 0;
        IpType ipTypeOld = null;
        if(request.isIsDeleting()){
            ipType = ipTypeDAO.getIpTypeRecord(requestData.getTypeCode(),requestData.getBusinessUnit());
            ipType.setRStatus("I");
            ipType.setRevisedBy(userInfo.getLoginId());
            ipType.setRevisionDate(dateUtil.getCurrentUTCDate());
            ipTypeDAO.saveUpdateDeleteIpType(ipType, null, false, true);
            DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(ipType.getAttachmentGrp(), "IP",
                    ipType.getBusinessUnit(), "I", false);
            dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
        }
        else if(request.isIsUpdating()){
            ipTypeOld = ipTypeDAO.getIpTypeRecord(requestData.getTypeCode(),requestData.getBusinessUnit());
            ipTypeOld.setRStatus("I");
            if(!isNull(requestData)){
                ipTypePk = ipTypeOld.getIpTypePk();
                requestData.setTypeRev(ipTypeOld.getTypeRev()+1);
            }
            else{
                request.setMessage("IP_TYPE_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
            ipType = new IpType();
        }
        else if(request.isIsCreating()){
            ipType = ipTypeDAO.getSingleIpTypeRecFromHistory(requestData.getTypeCode(),requestData.getBusinessUnit());
            if(!isNull(ipType) && request.getUseHistory() == null){
                request.setMessage("A".equals(ipType.getRStatus()) ? "ACTIVE_IP_TYPE_EXISTS" : "INACTIVE_IP_TYPE_EXISTS");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            } else if(!isNull(ipType) && request.getUseHistory()){
                copyProperties(ipType, requestData);
            } else if(isNull(ipType)){
                ipType = new IpType();
            }

        }
        
        if(isNullorEmpty(request.getMessage()) && !request.isIsDeleting()){
            long typeRev = 0;
            if(!isNull(ipType)) {
                typeRev = ipType.getTypeRev();
            }
            copyProperties(requestData, ipType);

            if(ipTypePk != 0){
                ipType.setIpTypePk(ipTypePk);
            }
            
            if(!isNull(ipType.getIsCommentRevised()) && ipType.getIsCommentRevised().equals("T")){
                long newMtsn = memoService.saveMemoHtml("IP", ipType.getBusinessUnit(), ipType.getCommentsText(), ipType.getCommentsMtsn());
                ipType.setCommentsMtsn(newMtsn);
            }
            
            if(!isNull(ipType.getIsHeaderTextRevised()) && ipType.getIsHeaderTextRevised().equals("T")){
                long newMtsn = memoService.saveMemoHtml("IP", ipType.getBusinessUnit(), ipType.getReportHeaderCommentsText(), ipType.getPageHeaderMtsn());
                ipType.setPageHeaderMtsn(newMtsn);
            }
                        
            if(!isNull(ipType.getIsFooterTextRevised()) && ipType.getIsFooterTextRevised().equals("T")){
                long newMtsn = memoService.saveMemoHtml("IP", ipType.getBusinessUnit(), ipType.getReportFooterCommentsText(), ipType.getPageFooterMtsn());
                ipType.setPageFooterMtsn(newMtsn);
            }
           
            
            ipType.setRevisionDate(dateUtil.getCurrentUTCDate());
            ipType.setRevisedBy(userInfo.getLoginId());

            //Setting Ext property
            IpTypeExt ipTypeExt = getIpExtensionProperty(request.getIpTypeRecord());
            ipType.setIpTypeExt(ipTypeExt);
            ipType.getIpTypeExt().setIpType(ipType);

            if(ipType.getIpTypeKey() == null || ipType.getIpTypeKey() == 0) {
                long res = zGlobalIdDAO.getNextId("IP_TYPE_KEY");
                ipType.setIpTypeKey(res);
            }

            if(request.isIsCreating() || request.isIsReactivating()){ //
                if(request.isIsReactivating()){
                    ipType.setTypeRev(ipType.getTypeRev() + 1);
                }
                else{
                    if(request.getUseHistory() == null) {
                        ipType.setTypeRev(new Long(1));
                    } else {
                        ipType.setTypeRev(typeRev + 1);
                        ipType.getIpTypeExt().setTypeRev(typeRev + 1);
                    }
                }
                ipType.setRStatus("A");
                ipTypeDAO.saveUpdateDeleteIpType(ipType, null,true, false);
                if (request.getUseHistory()) {
                    DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(ipType.getAttachmentGrp(), "IP",
                            ipType.getBusinessUnit(), "A", false);
                    dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
                }
            }
            else if(request.isIsUpdating()){ // || request.isIsReactivating()
                ipTypeDAO.saveUpdateDeleteIpType(ipType, ipTypeOld, false, false);
            }
            ipType.setIsCommentRevised("F");
            ipType.setIsHeaderTextRevised("F");
            ipType.setIsFooterTextRevised("F");
            
            request.setIpTypeRecord(ipType);
        }
        
        return request;   
    }
    
    public InspectTypeListResponseDTO getIpTypeHistoryList(IpTypeBaseRequestDTO request) throws Exception {
        InspectTypeListResponseDTO response = new InspectTypeListResponseDTO();
        response.setTypes(ipTypeDAO.getIpTypeRecordHistory(request.getTypeCode(), request.getBusinessUnit()));
        return response;
    }

    public IpTypeExt getIpExtensionProperty(IpType ipType) {
        IpTypeExt ipTypeExt = new IpTypeExt();
        ipTypeExt.setTypeRev(ipType.getTypeRev());
        ipTypeExt.setTypeCode(ipType.getTypeCode());
        ipTypeExt.setBusinessUnit(ipType.getBusinessUnit());
        if (ipType.getIpTypeExt() != null && ipType.getIpTypeExt().getInvokeTraceabilityControlIp() != null) {
            ipTypeExt.setInvokeTraceabilityControlIp(ipType.getIpTypeExt().getInvokeTraceabilityControlIp());
        } else {
            ipTypeExt.setInvokeTraceabilityControlIp("P");
        }
        if (ipType.getIpTypeExt() != null && ipType.getIpTypeExt().getPromptUserForComInpRev() != null) {
            ipTypeExt.setPromptUserForComInpRev(ipType.getIpTypeExt().getPromptUserForComInpRev());
        } else {
            ipTypeExt.setPromptUserForComInpRev("F");
        }
        if (ipType.getIpTypeExt() != null && ipType.getIpTypeExt().getForceReversalComment() != null) {
            ipTypeExt.setForceReversalComment(ipType.getIpTypeExt().getForceReversalComment());
        } else {
            ipTypeExt.setForceReversalComment("F");
        }
        return ipTypeExt;
    }
    
   
}

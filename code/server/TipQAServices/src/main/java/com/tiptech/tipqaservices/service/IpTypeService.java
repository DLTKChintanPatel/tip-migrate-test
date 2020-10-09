// LINT_TAG 55C3D0FF719431428742921A0860208736E3E1707C9F1B7F199445B78FE1B6C7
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
import com.tiptech.tipqaservices.dto.InspectTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.IpTypeBaseRequestDTO;
import com.tiptech.tipqaservices.dto.IpTypeSaveDeleteRequestDTO;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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

    public IpTypeSaveDeleteRequestDTO saveDeleteIpTypeRecord(IpTypeSaveDeleteRequestDTO request) throws Exception {
        IpType requestData = request.getIpTypeRecord();
        IpType ipType = null;
        long ipTypePk = 0;
        IpType ipTypeOld = null;
        if(request.isIsDeleting()){
            ipType = ipTypeDAO.getIpTypeRecord(requestData.getTypeCode(),requestData.getBusinessUnit());
            ipType.setRStatus("I");
            ipType.setRevisedBy(userInfo.getLoginId());
            ipType.setRevisionDate(dateUtil.getCurrentDBDate());
            ipTypeDAO.saveUpdateDeleteIpType(ipType, null, false, true);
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
            ipType = ipTypeDAO.getIpTypeRecord(requestData.getTypeCode(),requestData.getBusinessUnit());
            if(!isNull(ipType)){
                request.setMessage("ACTIVE_IP_TYPE_EXISTS");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
            ipType = new IpType();
        }
        
        if(isNullorEmpty(request.getMessage()) && !request.isIsDeleting()){
            org.springframework.beans.BeanUtils.copyProperties(requestData, ipType);
            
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
           
            
            ipType.setRevisionDate(dateUtil.getCurrentDBDate());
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
                    ipType.setTypeRev(new Long(1));
                }
                ipType.setRStatus("A");
                ipTypeDAO.saveUpdateDeleteIpType(ipType, null,true, false);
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

    private IpTypeExt getIpExtensionProperty(IpType ipType) {
        IpTypeExt ipTypeExt = new IpTypeExt();
        ipTypeExt.setTypeRev(ipType.getTypeRev());
        ipTypeExt.setTypeCode(ipType.getTypeCode());
        ipTypeExt.setBusinessUnit(ipType.getBusinessUnit());
        if (ipType.getIpTypeExt() != null && ipType.getIpTypeExt().getInvokeTraceabilityControlIp() != null) {
            ipTypeExt.setInvokeTraceabilityControlIp(ipType.getIpTypeExt().getInvokeTraceabilityControlIp());
        } else {
            ipTypeExt.setInvokeTraceabilityControlIp("P");
        }
        return ipTypeExt;
    }
    
   
}

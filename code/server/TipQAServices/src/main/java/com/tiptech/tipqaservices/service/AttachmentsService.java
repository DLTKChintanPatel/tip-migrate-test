// LINT_TAG 4EE0BAB7446F429854672E94B58442BEB9936CEBE8C760F7F32D2F6A3EC24F99
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqaservices.dto.AllCombineAttachmentRequestDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.CombineAttachmentRequestDTO;
import com.tiptech.tipqaservices.dto.CombineAttachmentResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.servlet.ServletContext;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import static java.util.Objects.isNull;

import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.dao.DmNotificationDAO;
import com.tiptech.tipqadatamodel.domain.DmDocument;

import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;

import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;

import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;

import com.tiptech.tipqadatamodel.util.DateUtils;

/**
 *
 * @author rjw
 */

@Service(value = "AttachmentsService")
@Scope("singleton")
public class AttachmentsService {
    @Autowired
    private AttachmentsDAO attachmentsDAO;
    
    @Autowired
    private ServletContext context;

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DmNotificationDAO dmNotificationDAO;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    GDmVendorRelDAO gDmVendorRelDAO;

    @Autowired
    private DMTypeDAO dmTypeDAO;

    @Autowired
    private  AccessControlDAO accessControlDAO;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private DateUtils dateUtils;
    final static Logger logger = LogManager.getLogger(AttachmentsService.class);
    
    public List<AttachmentResponseDTO> getAttachmentList(AttachmentRequestDTO aRequest) throws SQLException {
        List<AttachmentResponseDTO> response = new ArrayList<>();
        if(aRequest.getAttachmentGrp() > 0){
            response = attachmentsDAO.getAttachmentList(aRequest);
        }
        else if (aRequest.getAttachmentGrpList() != null && aRequest.getAttachmentGrpList().size() > 0){
            List<Long> grpList = aRequest.getAttachmentGrpList();
            Set<AttachmentResponseDTO> tempResponse = new LinkedHashSet<>();
            for(Long grp : grpList){
                AttachmentRequestDTO tempReq = aRequest;
                tempReq.setAttachmentGrp(grp);
                tempResponse.addAll(attachmentsDAO.getAttachmentList(tempReq));
            }
            response = new ArrayList<>(tempResponse);
        }
        return response;
    }
    
    public List<AttachmentResponseDTO> getAttachmentList(Session session, AttachmentRequestDTO aRequest) throws SQLException {
        List<AttachmentResponseDTO> response = new ArrayList<>();
        if(aRequest.getAttachmentGrp() > 0){
            response = attachmentsDAO.getAttachmentList(session, aRequest);
        }
        else if (aRequest.getAttachmentGrpList() != null && aRequest.getAttachmentGrpList().size() > 0){
            List<Long> grpList = aRequest.getAttachmentGrpList();
            Set<AttachmentResponseDTO> tempResponse = new LinkedHashSet<>();
            for(Long grp : grpList){
                AttachmentRequestDTO tempReq = aRequest;
                tempReq.setAttachmentGrp(grp);
                tempResponse.addAll(attachmentsDAO.getAttachmentList(session, tempReq));
            }
            response = new ArrayList<>(tempResponse);
        }
        return response;
    }

    @Transactional
    public AttachmentResponseDTO getAttachment(AttachmentRequestDTO aRequest) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getAttachment(session, aRequest, false);
    }

    @Transactional
    public AttachmentResponseDTO getAttachment(AttachmentRequestDTO aRequest, boolean doNotMarkAsViewed) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getAttachment(session, aRequest, doNotMarkAsViewed);
    }
    
    public AttachmentResponseDTO getAttachment(Session session, AttachmentRequestDTO aRequest, boolean doNotMarkAsViewed) throws SQLException {
        AttachmentResponseDTO response = null;

        //lgh: kind of a way to get one attachment in an adhoc manner. implemented for the ip result image that displays inline.
        if (aRequest.getAtSn() == 0 && aRequest.getAttachmentGrp() > 0) {
            List<AttachmentResponseDTO> responses = attachmentsDAO.getAttachmentList(session, aRequest);
            
            if (responses != null && responses.size() > 0) {
                AttachmentResponseDTO attachmentDTO = responses.get(0);
                AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();
                
                tempRequest.setAtSn(attachmentDTO.getAtSn());
                tempRequest.setAtRev(attachmentDTO.getAtRev());
                tempRequest.setAttachmentGrp(attachmentDTO.getAttachmentGrp());
                tempRequest.setBusinessUnit(attachmentDTO.getBusinessUnit());
                
                tempRequest.setModuleType(aRequest.getModuleType());
                tempRequest.setrStatus(aRequest.getrStatus());
                
                response = attachmentsDAO.getAttachment(session, tempRequest);
                if (!doNotMarkAsViewed && (StringUtils.isEmpty(response.getMessage()) || response.getMessage().startsWith("Success")) ) {
                    // Mark attachment as read
                    attachmentsDAO.markAttachmentAsViewed(session, aRequest.getModuleType(), tempRequest.getBusinessUnit(), tempRequest.getAtSn(), tempRequest.getAtRev());
                }
            } 
        }  else if(aRequest.getDmsn() !=0 && aRequest.getDmsnBusinessUnit() != null) {

            response = attachmentsDAO.getDMDocumentFileByRev(session, aRequest.getDmsn(), aRequest.getDocRev(), aRequest.getDmsnBusinessUnit(), false, "");
            response.setFilename((isNull(response.getDocRev()) ? "" : "Rev_" + response.getDocRev() + "_") + response.getFilename());
            response.setStoreFile(attachmentsDAO.getAttachment(session, aRequest).getStoreFile());

            String  loginId = userInfo.getLoginId();
            if(checkForViewVisibilityForRelForDoctype(aRequest.getDmsn(), aRequest.getDmsnBusinessUnit())){

                    List<AcIdSupplierRel> acSupplierLoginList =  getSupplierSiteRelationForDocument( aRequest.getDmsnBusinessUnit(), aRequest.getDmsn(), loginId);
                    if(acSupplierLoginList != null && acSupplierLoginList.size() > 0){
                        for(AcIdSupplierRel acIdSupplierRel: acSupplierLoginList){
                            try {
                                updateDMNotificationsForViewedDocument(acIdSupplierRel.getSupplierNumber(), acIdSupplierRel.getSiteCode(), loginId, aRequest.getDmsn(), aRequest.getDocRev() ,response.getFilename(), aRequest.getDmsnBusinessUnit(), null, false);
                            } catch (Throwable e) {
                                throw new RuntimeException(e);
                            }
                        }
                    }

                    AcIdsBum acIdsBum = getCustomerLoginForDocument(aRequest.getDmsn(), loginId, aRequest.getDmsnBusinessUnit());
                    if(acIdsBum != null && !StringHelper.isNullorEmpty(acIdsBum.getRestrictCustomer())){
                        try {
                            updateDMNotificationsForViewedDocument(null, null, loginId,  aRequest.getDmsn(), aRequest.getDocRev(),response.getFilename(), aRequest.getDmsnBusinessUnit(), acIdsBum.getRestrictCustomer(), false);
                        } catch (Throwable e) {
                            throw new RuntimeException(e);
                        }
                    }


                List<String> approvalGroupListFromLoginId = approvalGroupService.getApprGroupsUsingLoginIdAndBu(loginId, aRequest.getDmsnBusinessUnit());
                if(approvalGroupListFromLoginId != null && approvalGroupListFromLoginId.size() > 0){
                    for(String approvalGrp: approvalGroupListFromLoginId){
                        if(!StringHelper.isNullorEmpty(approvalGrp)){
                            try {
                                updateDMNotificationsForViewedDocument(null, null, approvalGrp, aRequest.getDmsn(), aRequest.getDocRev(), response.getFilename(), aRequest.getDmsnBusinessUnit(), null, true);
                            }catch(Throwable e) {
                                throw new RuntimeException(e);
                            }
                        }

                    }
                }

                // Bug 2511821 Fix: Update notification records for direct login IDs
                // This handles cases where admin manually adds login ID to notification grid
                try {
                    updateDMNotificationsForViewedDocument(null, null, loginId,
                        aRequest.getDmsn(), aRequest.getDocRev(), response.getFilename(),
                        aRequest.getDmsnBusinessUnit(), null, false);
                } catch (Throwable e) {
                    logger.error("Error updating DM notification for login ID: " + loginId, e);
                }

            }


            if ( !doNotMarkAsViewed && (StringUtils.isEmpty(response.getMessage()) || response.getMessage().startsWith("Success") ) ) {
                // Mark attachment as read
                attachmentsDAO.markAttachmentAsViewed(session, aRequest.getModuleType(), aRequest.getBusinessUnit(), aRequest.getAtSn(), aRequest.getAtRev());
            }
        } else {
            response = attachmentsDAO.getAttachment(session, aRequest);
            if ( !doNotMarkAsViewed && (StringUtils.isEmpty(response.getMessage()) || response.getMessage().startsWith("Success") ) ) {
                // Mark attachment as read
                attachmentsDAO.markAttachmentAsViewed(session, aRequest.getModuleType(), aRequest.getBusinessUnit(), aRequest.getAtSn(), aRequest.getAtRev());
            }
        }
        return response;
    }
    
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest) throws SQLException {
        return updateAttachment(aRequest, userInfo.getLoginId());
    }

    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest, String loginId) throws SQLException {
        aRequest.setLoginId(loginId);
        return attachmentsDAO.updateAttachment(aRequest);
    }
    
    public AttachmentResponseDTO getDMDocumentFile(long dmsn, String docRev, String fileName, String businessUnit, boolean useDmDocument, String documentStoredAs) throws SQLException {
        AttachmentResponseDTO response = attachmentsDAO.getDMDocumentFileByRev(dmsn, docRev, businessUnit, useDmDocument, documentStoredAs);
        
        //TODO lgh: we also need to updateRelation DM_NOTIFICATIONS?

        response.setFilename(fileName);
        return response;
    }

    public void updateDMNotificationsForViewedDocument(String supplier, String siteCode,
                                                   String loginId,long dmsn, String docRev, String fileName, String businessUnit, String customerNumber, boolean isForApprovalGroup) throws Throwable {

        DmNotifications dmnotification = dmNotificationDAO.getExistingDmNotifications(dmsn, loginId, new java.util.ArrayList<String>(){{ add(businessUnit); }}, supplier, siteCode, customerNumber, docRev);
        if(!isNull(dmnotification)) {
            boolean isRecordEdited = false;
            if(!"T".equals(dmnotification.getIsVerified())) {
                dmnotification.setIsVerified("T");
                isRecordEdited = true;
            }
            if(isNull(dmnotification.getDocReviewDate())) {
                dmnotification.setDocReviewDate(dateUtils.getCurrentUTCDate());
                isRecordEdited = true;
            }
            if(isRecordEdited) {
                dmNotificationDAO.saveOrUpdateDmNotifications(dmnotification);
            }
        }else if(isNull(dmnotification) && !isForApprovalGroup){
            DmNotifications dmNotificationNewObj =  new DmNotifications(0, dmsn, loginId,
                    businessUnit, 1L, null, null, dateUtils.getCurrentUTCDate(), docRev, null, "T", supplier, siteCode, customerNumber);
            dmNotificationDAO.saveOrUpdateDmNotifications(dmNotificationNewObj);
        }

    }

    @Transactional
    public long copyAttachments(String srcModule, String srcBusinessUnit, long srcAttachmentGroup,
                                String destModule, String destBusinessUnit) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return copyAttachments(srcModule, srcBusinessUnit, srcAttachmentGroup, destModule, destBusinessUnit, session);
    }

    public long copyAttachments(String srcModule, String srcBusinessUnit, long srcAttachmentGroup,
                                String destModule, String destBusinessUnit, Session session) throws SQLException {
        AttachmentRequestDTO copyFromAttachmentDTO = new AttachmentRequestDTO(srcModule, "A", srcAttachmentGroup, srcBusinessUnit);
        AttachmentRequestDTO copyToAttachmentDTO = new AttachmentRequestDTO(destModule, "A", 0, destBusinessUnit);
        AttachmentCopyRequestDTO copyAttachmentsDTO = new AttachmentCopyRequestDTO(copyFromAttachmentDTO, copyToAttachmentDTO);
        return copyAttachments(copyAttachmentsDTO, session);
    }

    @Transactional
    public long copyAttachments(AttachmentCopyRequestDTO request) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return copyAttachments(request, session);
    }

    public long copyAttachments(AttachmentCopyRequestDTO request, Session session) throws SQLException {
        long attachGrp;
        AttachmentRequestDTO attachmentTo = request.getCopyToAttachmentDTO();

        AttachmentRequestDTO fromCopy = request.getCopyFromAttachmentDTO();
        List<AttachmentResponseDTO> attachmentsFrom = attachmentsDAO.getAttachmentList(session, fromCopy);


        AttachmentUpdateRequestDTO updateRequest = new AttachmentUpdateRequestDTO();
        copyProperties(attachmentTo, updateRequest, getNullPropertyNames(attachmentTo));
        updateRequest.setUpdateKind(UpdateKind.MoveGroup);
        updateRequest.setLoginId(userInfo.getLoginId());

        AttachmentResponseDTO moveGroupResponse = attachmentsDAO.updateAttachment(updateRequest, session);

        attachGrp = moveGroupResponse.getAttachmentGrp();
        
        AttachmentRequestDTO dto = new AttachmentRequestDTO();
        for (AttachmentResponseDTO attachmentFrom : attachmentsFrom) {
            copyProperties(attachmentFrom, dto, getNullPropertyNames(attachmentFrom));
            dto.setModuleType(fromCopy.getModuleType());
            dto.setrStatus(fromCopy.getrStatus());

            AttachmentResponseDTO attachment = attachmentsDAO.getAttachment(session, dto);

            copyProperties(attachment, updateRequest, getNullPropertyNames(attachment));
            updateRequest.setUpdateKind(UpdateKind.Insert);
            updateRequest.setModuleType(attachmentTo.getModuleType());
            updateRequest.setAttachmentGrp(0);
            updateRequest.setBusinessUnit(request.getCopyToAttachmentDTO().getBusinessUnit());
            attachmentsDAO.updateAttachment(updateRequest, attachGrp, session);
        }

        if (fromCopy.getAttachmentGrpTemplate() > 0) {
            fromCopy.setAttachmentGrp(fromCopy.getAttachmentGrpTemplate());
            copyDmTemplates(request, attachGrp);
        }

        return attachGrp;
    }

    public CombineAttachmentResponseDTO getCombinedAttachmentGrp(AllCombineAttachmentRequestDTO requestDTO) throws Exception {
        List<CombineAttachmentRequestDTO> allAttachListToCombine = requestDTO.getAllAttachListToCombine();
        List<Long> combinedAttachGrpList = new ArrayList<>();
        CombineAttachmentResponseDTO combineResponse = new CombineAttachmentResponseDTO();
        for (CombineAttachmentRequestDTO attach : allAttachListToCombine) {
            long combinedAttachGrp = 0;
            for (AttachmentRequestDTO aRequest : attach.getAttachListToCombine()) {
                combinedAttachGrp = attachmentsDAO.copyAttachmentGroup(aRequest.getModuleType(), aRequest.getAttachmentGrp(), aRequest.getBusinessUnit(), aRequest.getModuleType(),
                    aRequest.getBusinessUnit(), combinedAttachGrp);
            }
            combinedAttachGrp =  attachmentsDAO.copyAttachmentGroup(attach.getAttachListToCombine().get(0).getModuleType(), combinedAttachGrp, attach.getAttachListToCombine().get(0).getBusinessUnit(),
                    attach.getDestModuleType(), attach.getDestBusinessUnit(), 0);
            combinedAttachGrpList.add(combinedAttachGrp);
        }
        combineResponse.setCombinedAttachmentGrpList(combinedAttachGrpList);
        return combineResponse;
    }
    
    public ReportResponseDTO getSqmUserGuide() throws FileNotFoundException, IOException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        
        String userGuideFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"userGuide"+File.separator+"TIPSQMUserGuide.pdf";
        logger.debug("UserGuide path: "+userGuideFilePath);
        
        InputStream inputStream = null;
        byte[] bytes = null;
        try 
        {
            inputStream = new FileInputStream(userGuideFilePath);
            bytes = readFully(inputStream);
        } 
        finally
        {
            if (inputStream != null)
            {
                inputStream.close();
            }
        }
        response.setAttachment(bytes);
        response.setFilename("TIPSQM User Guide.pdf");
        
        return response;
    }
    
    public ReportResponseDTO getSfeUserGuide() throws FileNotFoundException, IOException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        
        String userGuideFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"userGuide"+File.separator+"TIPSFEUserGuide.pdf";
        logger.debug("UserGuide path: "+userGuideFilePath);
        
        InputStream inputStream = null;
        byte[] bytes = null;
        try 
        {
            inputStream = new FileInputStream(userGuideFilePath);
            bytes = readFully(inputStream);
        } 
        finally
        {
            if (inputStream != null)
            {
                inputStream.close();
            }
        }
        response.setAttachment(bytes);
        response.setFilename("TIPSFE User Guide.pdf");
        
        return response;
    }
    
    private static byte[] readFully(InputStream stream) throws IOException
    {
        byte[] buffer = new byte[8192];
        ByteArrayOutputStream baos = new ByteArrayOutputStream();

        int bytesRead;
        while ((bytesRead = stream.read(buffer)) != -1)
        {
            baos.write(buffer, 0, bytesRead);
        }
        return baos.toByteArray();
    }

    public long copyDmTemplates(long attachmentGroup, String srcModule, String destModule,
                                String srcBusinessUnit, String destBusinessUnit) throws SQLException {
        if (attachmentGroup <= 0) {
            return 0;
        }
        AttachmentRequestDTO copyFromAttachmentDTO = new AttachmentRequestDTO(srcModule, "A", attachmentGroup, srcBusinessUnit);
        AttachmentRequestDTO copyToAttachmentDTO = new AttachmentRequestDTO(destModule, "A", 0, destBusinessUnit);
        AttachmentCopyRequestDTO copyAttachmentsDTO = new AttachmentCopyRequestDTO(copyFromAttachmentDTO, copyToAttachmentDTO);
        return copyDmTemplates(copyAttachmentsDTO, 0);
    }

    public long copyDmTemplates(AttachmentCopyRequestDTO request, long attachGrp) throws SQLException {
        if ( isNull( request ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( request, AttachmentCopyRequestDTO.class ) );
        }
        try {
            AttachmentRequestDTO attachmentTo = request.getCopyToAttachmentDTO();
            AttachmentRequestDTO fromCopy = request.getCopyFromAttachmentDTO();
            List<AttachmentResponseDTO> attachmentsFrom = attachmentsDAO.getAttachmentList( fromCopy );
            for ( AttachmentResponseDTO attachmentFrom : attachmentsFrom ) {
                AttachmentResponseDTO attachment = attachmentsDAO.getDMDocumentFileByRev(attachmentFrom.getDmsn(),
                        null,  attachmentFrom.getDmsnBusinessUnit(), false, "");
                AttachmentUpdateRequestDTO updateRequest = getAttachmentUpdateRequestDTO(attachmentTo, attachmentFrom, attachment);
                AttachmentResponseDTO newInserted = attachmentsDAO.updateAttachment( updateRequest, attachGrp );
                attachGrp = newInserted.getAttachmentGrp();  //  if attachGrp = 0, then first call to updateAttachment will get the new group, and we will reuse that group for the next dm template.
            }
        } catch ( Exception ex ) {
            logger.error( "Error occured while copying DM Templates into criteria", ex );
            ex.printStackTrace();
            throw ex;
        }

        return attachGrp;
    }

    private AttachmentUpdateRequestDTO getAttachmentUpdateRequestDTO(AttachmentRequestDTO attachmentTo,
                                                                     AttachmentResponseDTO attachmentFrom,
                                                                     AttachmentResponseDTO attachment) {
        AttachmentUpdateRequestDTO updateRequest = new AttachmentUpdateRequestDTO();
        updateRequest.setUpdateKind(UpdateKind.Insert);
        updateRequest.setModuleType(attachmentTo.getModuleType());
        updateRequest.setBusinessUnit(attachmentTo.getBusinessUnit());
        updateRequest.setProprietary(attachmentFrom.getProprietary());
        updateRequest.setDmsn(attachmentFrom.getDmsn());
        updateRequest.setDmsnBusinessUnit(attachmentFrom.getDmsnBusinessUnit());
        updateRequest.setDocRev(attachment.getDocRev());
        updateRequest.setAttachment(attachment.getAttachment());
        updateRequest.setFilename(attachment.getFilename());
        updateRequest.setStoreFile("T");
        updateRequest.setStoreDoc("T");
        updateRequest.setDocViewed("F");
        return updateRequest;
    }

    public boolean checkForViewVisibilityForRelForDoctype(long dmsn, String businessUnit) {
        boolean result = false;
        DmDocument dmDocument = dmDocumentDAO.getDmDocumentRecord(dmsn, businessUnit);
        if(dmDocument != null && !StringHelper.isNullorEmpty(dmDocument.getDmStatus()) && dmDocument.getDmStatus().equals("REL") &&  !StringHelper.isNullorEmpty(dmDocument.getDmTypeCode())){
            DmType dmType = dmTypeDAO.getDmType(new ArrayList<String>(){{ add(businessUnit);}}, dmDocument.getDmTypeCode());
            if(dmType != null && "T".equals(dmType.getActiveViewReleasedNoti())){
                result = true;
            }
        }
        return result;
    }

    public List<AcIdSupplierRel> getSupplierSiteRelationForDocument(String businessUnit, long dmsn, String loginId){
        List<AcIdSupplierRel> acIdSupplierRelList = accessControlDAO.getAcidDmSupplierRelSupplierDetails(loginId, businessUnit, true, dmsn);
        return acIdSupplierRelList;
    }

    public AcIdsBum getCustomerLoginForDocument(long dmsn, String loginId, String businessUnit){
        AcIdsBum acIdsBum = accessControlDAO.getCustomerLoginForDocument(dmsn, loginId, businessUnit);
        return acIdsBum;
    }
}

// LINT_TAG 4EE0BAB7446F429854672E94B58442BEB9936CEBE8C760F7F32D2F6A3EC24F99
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMAttachmentRequestDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.servlet.ServletContext;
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
        logger.error("TWJ-8760: Starting  getAttachment ");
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
            response = attachmentsDAO.getDMDocumentFileByRev(session, aRequest.getDmsn(), aRequest.getDocRev(), aRequest.getDmsnBusinessUnit(), false);
            response.setFilename((isNull(response.getDocRev()) ? "" : "Rev_" + response.getDocRev() + "_") + response.getFilename());
            response.setStoreFile(attachmentsDAO.getAttachment(session, aRequest).getStoreFile());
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
        logger.error("TWJ-8760: End of getAttachment ");
        return response;
    }
    
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest) throws SQLException {
        return updateAttachment(aRequest, userInfo.getLoginId());
    }

    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest, String loginId) throws SQLException {
        aRequest.setLoginId(loginId);
        return attachmentsDAO.updateAttachment(aRequest);
    }
    
    public AttachmentResponseDTO getDMDocumentFile(long dmsn, String docRev, String fileName, String businessUnit, boolean useDmDocument) throws SQLException {
        String newFileName = "Rev" + docRev + fileName;
        AttachmentResponseDTO response = attachmentsDAO.getDMDocumentFileByRev(dmsn, docRev, businessUnit, useDmDocument);
        
        //TODO lgh: we also need to updateRelation DM_NOTIFICATIONS?
        
        response.setFilename(newFileName);
        return response;
    }
	
    public long copyAttachments(AttachmentCopyRequestDTO request) throws SQLException {
        long attachGrp;
        AttachmentRequestDTO attachmentTo = request.getCopyToAttachmentDTO();
        
        AttachmentRequestDTO fromCopy = request.getCopyFromAttachmentDTO();
        List<AttachmentResponseDTO> attachmentsFrom = attachmentsDAO.getAttachmentList(fromCopy);
        
        
        AttachmentUpdateRequestDTO updateRequest = new AttachmentUpdateRequestDTO();
        copyProperties(attachmentTo, updateRequest, getNullPropertyNames(attachmentTo));
        updateRequest.setUpdateKind(UpdateKind.MoveGroup);
        updateRequest.setLoginId(userInfo.getLoginId());
        
        AttachmentResponseDTO moveGroupResponse = attachmentsDAO.updateAttachment(updateRequest);

        attachGrp = moveGroupResponse.getAttachmentGrp();
        
        AttachmentRequestDTO dto = new AttachmentRequestDTO();
        for (AttachmentResponseDTO attachmentFrom : attachmentsFrom) {
            copyProperties(attachmentFrom, dto, getNullPropertyNames(attachmentFrom));
            dto.setModuleType(fromCopy.getModuleType());
            dto.setrStatus(fromCopy.getrStatus());
            
            AttachmentResponseDTO attachment = attachmentsDAO.getAttachment(dto); 
            
            copyProperties(attachment, updateRequest, getNullPropertyNames(attachment));
            updateRequest.setUpdateKind(UpdateKind.Insert);
            updateRequest.setModuleType(attachmentTo.getModuleType());
            updateRequest.setAttachmentGrp(0);
            updateRequest.setBusinessUnit(request.getCopyToAttachmentDTO().getBusinessUnit());
            attachmentsDAO.updateAttachment(updateRequest, attachGrp);
        }
        
        return attachGrp;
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

    public long copyDMTemplatesToModule (
            AttachmentCopyRequestDTO request,
            String masterBusinessUnit,
            String loginID ) throws Exception {
        if ( isNull( request ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( request, AttachmentCopyRequestDTO.class ) );
        }
        long attachGrp = 0L; //Long.MIN_VALUE;
        try {
            AttachmentRequestDTO attachmentTo = request.getCopyToAttachmentDTO();
            AttachmentUpdateRequestDTO updateRequest = new AttachmentUpdateRequestDTO();
            copyProperties( attachmentTo, updateRequest, getNullPropertyNames( attachmentTo ) );
            //updateRequest.setUpdateKind(UpdateKind.MoveGroup);
            /**
             * Moving the existing DM template attachments to a new attachment
             * group in DM_GRP_TO_ATTACH table
             */
            //AttachmentResponseDTO moveGroupResponse = attachmentsDAO.updateAttachment(updateRequest);
            //attachGrp = moveGroupResponse.getAttachmentGrp();

            AttachmentRequestDTO fromCopy = request.getCopyFromAttachmentDTO();
            List<AttachmentResponseDTO> attachmentsFrom = attachmentsDAO.getAttachmentList( fromCopy );
            DMAttachmentRequestDTO dto = null;
            for ( AttachmentResponseDTO attachmentFrom : attachmentsFrom ) {

                dto = new DMAttachmentRequestDTO();
                copyProperties( attachmentFrom, dto, getNullPropertyNames( attachmentFrom ) );
                dto.setModuleType( fromCopy.getModuleType() );
                dto.setrStatus( fromCopy.getrStatus() );
                dto.setMasterBusinessUnit( masterBusinessUnit );
                dto.setLoginId( loginID );
                //dto.setDm(attachmentFrom.getDmsn());
                AttachmentResponseDTO attachment = attachmentsDAO.getDMDocumentFileByRev(attachmentFrom.getDmsn(), null, attachmentFrom.getDmsnBusinessUnit(), false); //Need to get the latest rev of DM template

                copyProperties( dto, updateRequest, getNullPropertyNames( dto ) );
                updateRequest.setAttachment( attachment.getAttachment() );
                updateRequest.setUpdateKind( UpdateKind.Insert );
                updateRequest.setModuleType( attachmentTo.getModuleType() );

                updateRequest.setAttachmentGrp( 0 );
                updateRequest.setStoreDoc( "F" );
                updateRequest.setDmsn( 0L );
                updateRequest.setStoreFile( "T" );
                updateRequest.setProprietary( "F" );
                updateRequest.setDmsnBusinessUnit( "" );
                updateRequest.setDocRev( "" );
                updateRequest.setDocViewed( "F" );

                AttachmentResponseDTO newInserted = attachmentsDAO.updateAttachment( updateRequest, attachGrp );
                attachGrp = newInserted.getAttachmentGrp();  //First call to updateAttachment will get the new group and we will reuse that group for the next dm template.
            }
        } catch ( Exception ex ) {
            logger.error( "Error occured while copying DM Templates into criteria", ex );
            ex.printStackTrace();
            throw ex;
        }

        return attachGrp;
    }
}

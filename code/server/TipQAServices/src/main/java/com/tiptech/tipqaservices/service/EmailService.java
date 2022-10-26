// LINT_TAG 75C6EE0942684570A46F164E0A5C6724E54B0407F67FCECE22F03B05DFB9975C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.EmailDAO;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupToLoginDTO;
import com.tiptech.tipqadatamodel.dto.BaseReportDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.EmailAttachmentDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SendEmailInfoDTO;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.mail.SendFailedException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;

import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */

@Service(value = "EmailService")
@Scope("singleton")
public class EmailService {
    @Autowired
    private EmailDAO emailDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private FindPersonOrApprGrpDAO findPersonOrApprGrpDAO;
    
    @Autowired
    private AttachmentsDAO attachmentsDAO;
    
    @Autowired
    private SubscriptionDAO subscriptionDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private InterfaceDAO interfaceDAO;
    
    @Autowired
    private ThreadExecutorService executorService;

    @Autowired
    NotificationService notificationService;

    @Autowired
    NotificationTemplateService notificationTemplateService;

    @Autowired
    EmailMsgWebDAO emailMsgWebDAO;


    public void createEmailRecord(Session session, String documentNumber, String module, String whoResp, String status,
                                  String loginId, String businessUnit, String memoText, List<String> ccUsers, 
                                  String value, long docSn, long mtsn, BigDecimal qtyNc, Date dateResponseDue,
                                  Date dateExtended, Date dateActionDue, boolean canActivateParallelEmails,
                                  boolean canActivateReleaseNotification, String emailFor, String taskPlan, 
                                  String taskPlanDesc, String docSummary, String previousStatus,
                                  String notificationType) throws Exception {

        String messageText = "";
        boolean canSendPrimaryEmail = false;
        boolean canSendCCEmail = false;
        String whoRespFormattedName = "";
        String whoRespEmail = "";
        String whoByFormattedName = "";
        String whoByEmail = "";
        String primaryLogins = "";
        String ccLogins = "";
        AcIds loginRecord;
        List<ApprovalGroupToLoginDTO> approvalGroupToLogins;
        // key functionality from TSharedData.RecordEmailInfo that was missed.. 
                  
        if (!TipUtils.isApprovalGroup(whoResp)) {
            loginRecord = getLoginInfo(whoResp, module);
            
            if (Objects.nonNull(loginRecord)) {
                whoRespFormattedName = loginRecord.getFirstname().trim() + " " + loginRecord.getLastname().trim();
                whoRespEmail = loginRecord.getEmail();

                if (StringHelper.isNullorEmpty(whoRespEmail)) {
                    whoRespEmail = "Email not on file";
                }
                
                canSendPrimaryEmail = canReceiveEmail(loginRecord, module);
                
                if (canSendPrimaryEmail) {
                    primaryLogins = whoResp;
                }
            }
        } else {
            approvalGroupToLogins = findPersonOrApprGrpDAO.getApprovalGroupToLogins(session, whoResp, module, businessUnit, true, false);
            String comma = "";
            if (Objects.nonNull(approvalGroupToLogins)) { 
                canSendPrimaryEmail = true;
                for (ApprovalGroupToLoginDTO dto : approvalGroupToLogins) {
                    whoRespFormattedName = whoRespFormattedName + comma + dto.getFirstName() + " " + dto.getLastName();
                    
                    if (comma.isEmpty()) {
                        comma = ", ";
                    }
                    
                    if (dto.isUseAsPrimary()) {
                        if (!primaryLogins.isEmpty()) {
                            primaryLogins = primaryLogins + System.lineSeparator();
                        }
                        primaryLogins = primaryLogins + dto.getLoginId();
                    } else {
                        if (!ccLogins.isEmpty()) {
                            ccLogins = ccLogins + System.lineSeparator();
                        }
                        ccLogins = ccLogins + dto.getLoginId();
                    }  
                }
            }
        }
        
        loginRecord = getLoginInfo(loginId, module);
            
        if (Objects.nonNull(loginRecord)) {
            whoByFormattedName = loginRecord.getFirstname().trim() + " " + loginRecord.getLastname().trim();
            whoByEmail = loginRecord.getEmail();

            if (StringHelper.isNullorEmpty(whoByEmail)) {
                whoByEmail = "Email not on file";
            }
        }
        
        if (Objects.nonNull(ccUsers)) {
            
            List<String> tempCCList = new ArrayList();

            for (String ccUser : ccUsers) {
                if (!tempCCList.contains(ccUser)) {
                    if (!TipUtils.isApprovalGroup(ccUser)) {
                        loginRecord = getLoginInfo(whoResp, module);

                        if (Objects.nonNull(loginRecord)) {
                            tempCCList.add(ccUser);
                            canSendCCEmail = true;
                        }  
                    } else {
                        approvalGroupToLogins = findPersonOrApprGrpDAO.getApprovalGroupToLogins(session, ccUser, module, businessUnit, true, false);

                        if (Objects.nonNull(approvalGroupToLogins)) {
                            canSendCCEmail = true;
                            for (ApprovalGroupToLoginDTO dto : approvalGroupToLogins) {
                                if (!tempCCList.contains(dto.getLoginId())) {
                                    tempCCList.add(dto.getLoginId());
                                }
                            }   
                        }   
                    }
                }
            }  
            
            ccLogins = ""; //lgh 2/10/2016: not sure why we don't append if there are existing, but in Delphi we wipe out any existing values.
            
            for (String user : tempCCList) {
                if(user != null){
                    if (!ccLogins.isEmpty()) {
                        ccLogins = ccLogins + System.lineSeparator();
                    }
                    ccLogins = ccLogins + user;
                }
            }
        }
        
        List<String> extraRecipients = new ArrayList();
        
        if ("NC".equalsIgnoreCase(module) ) {
            NcSubscriptionListRequestDTO req = new NcSubscriptionListRequestDTO();
            req.setNcsn(docSn);
            req.setBusinessUnit(businessUnit);
            List<NcSubscriptionInfoDTO> subscriptions = subscriptionDAO.getNcSubscriptionList(session, req, true);
            for(NcSubscriptionInfoDTO subscription : subscriptions) {
                extraRecipients.add(subscription.getLoginId());
            }
            if("TASK_PLAN".equals(emailFor)){
                messageText = generateNcTaskPlanEmailText(documentNumber, whoResp, dateActionDue, dateUtils.getCurrentUTCDate(), taskPlan, taskPlanDesc);
            }
            else{
                messageText = generateNcEmailText(documentNumber, value, qtyNc, status, businessUnit, whoResp, whoRespFormattedName,
                                                whoRespEmail, loginId, whoByFormattedName, whoByEmail, memoText, mtsn);
            }
            
        } if ("CH".equalsIgnoreCase(module) ) {
            ChSubscriptionListRequestDTO req = new ChSubscriptionListRequestDTO();
            req.setChsn(docSn);
            req.setBusinessUnit(businessUnit);
            List<ChSubscriptionInfoDTO> subscriptions = subscriptionDAO.getChSubscriptionList(session, req, true);
            for(ChSubscriptionInfoDTO subscription : subscriptions) {
                extraRecipients.add(subscription.getLoginId());
            }
            messageText = generateChEmailText(documentNumber, value, qtyNc, status, businessUnit, whoResp, whoRespFormattedName,
                                                whoRespEmail, loginId, whoByFormattedName, whoByEmail, memoText, mtsn);
            
        } else if ("CA".equalsIgnoreCase(module)){
            CaSubscriptionListRequestDTO req = new CaSubscriptionListRequestDTO();
            req.setCasn(docSn);
            req.setBusinessUnit(businessUnit);
            List<CaSubscriptionInfoDTO> subscriptions = subscriptionDAO.getCaSubscriptionList(session, req, true);
            for(CaSubscriptionInfoDTO subscription : subscriptions) {
                extraRecipients.add(subscription.getLoginId());
            }
            if("TASK_PLAN".equals(emailFor)){
                messageText = generateCaTaskPlanEmailText(documentNumber, whoResp, dateActionDue, dateUtils.getCurrentUTCDate(), taskPlan, taskPlanDesc);
            }
            else{
                messageText = generateCaEmailText(documentNumber, status, businessUnit, whoResp, whoRespFormattedName,
                                                whoRespEmail, loginId, whoByFormattedName, whoByEmail, dateResponseDue,
                                   dateExtended, dateActionDue);
            }
        } else if ( "RI".equalsIgnoreCase(module) ) {
           messageText = generateSiEmailText(documentNumber, memoText, whoResp, whoRespFormattedName, whoRespEmail, loginId, whoByFormattedName, whoByEmail, dateResponseDue); 
        } else if ( "AM".equalsIgnoreCase(module) ) {
           messageText = generateAmEmailText(documentNumber, whoResp, whoRespFormattedName, whoRespEmail, loginId, whoByFormattedName, whoByEmail);
        } else if ( "SPC".equalsIgnoreCase(module) ) {
            messageText = generateSpcEmailText(documentNumber, status, businessUnit, loginId, whoByFormattedName, whoByEmail);
        }
        
        
        if (canSendPrimaryEmail || canSendCCEmail) {
            //  Don't send emails to ourselves, we already know we processed the record
            if ((!whoResp.equals(loginId) || "SPC".equalsIgnoreCase(module)) && loginRecord != null && loginRecord.getEmail() != null) {   //NOPMD
                writeEmailRecord(session, whoResp, "U", module, messageText, primaryLogins, ccLogins, businessUnit, "", docSn,
                        mtsn, canActivateParallelEmails, "", loginRecord.getEmail(), false, null, null,
                        "", false);
            }
        }
        
        if(!extraRecipients.isEmpty() && loginRecord != null && loginRecord.getEmail() != null) {
            String subscriptionMessage = this.generateSubscriptionEmailText(module, docSn, docSummary, previousStatus, status, loginId, whoByFormattedName, whoByEmail, whoResp, whoRespFormattedName, whoRespEmail, businessUnit, memoText, notificationType);
            for(String recipient : extraRecipients) {
                if(!StringHelper.isNullorEmpty(subscriptionMessage)) {
                    writeEmailRecord(session, recipient, "U", module, subscriptionMessage, recipient, "", businessUnit, "", docSn,
                            mtsn, true, "", loginRecord.getEmail(), false, null, null,
                            "", false);
                }
            } 
        }
    }
    
    public String generateSubscriptionEmailText(String moduleName, long documentNumber, String summary, 
                    String prevStatus, String newStatus, 
                    String actionBy, String actionByFullName, String actionByEmail, 
                    String whoRespBy, String whoRespByFullName, String whoRespByEmail, 
                    String businessUnit, String memoText, String notificationType) throws Exception {
        if(!StringHelper.isNullorEmpty(notificationType)) {
            String emailText = moduleName+" document" + " " + documentNumber;
            if (!StringHelper.isNullorEmpty(summary)) {
                emailText = emailText + " - "+summary +";";
            }

            emailText = emailText + " Business Unit: "+businessUnit+"; ";
            if("PROCESS".equals(notificationType)) {
                emailText = emailText + "was Processed from status " +prevStatus+ " to " + newStatus;
            }
            if("REVERSE".equals(notificationType)) {
                emailText = emailText + "was Reversed from status " +prevStatus+ " to " + newStatus;
            }
            if("REASSIGN".equals(notificationType)) {
                emailText = emailText + "was Reassigned to user "+whoRespBy+"  ("+whoRespByFullName+" – "+whoRespByEmail+") ";
            }
            emailText = emailText +" by user "+actionBy+"  ("+actionByFullName+" – "+actionByEmail+") "
                    + "on "+dateUtils.getCurrentUTCDate().toString();
            
            if("REVERSE".equals(notificationType) || "REASSIGN".equals(notificationType)) {
                if ((StringHelper.isNullorEmpty(memoText))) {
                    emailText = emailText + " without comment.";
                } else {
                    emailText = emailText + " with the following comments: " + memoText;    
                }
            }
           
            return emailText;
        } else {
            return null;
        }
    }
    
    public boolean writeEmailRecord(Session session, String recipient, String recType, String msgType, String msgText, String primaryLogins,
                                 String ccLogins, String businessUnit, String aReportType, long docSn, long mtsn, boolean canActivateParallelEmails,
                                 String siteCode, String recipntEmail, boolean hasAttachment, byte[] attachment, String attachmentName, String subject,
                                 boolean isFromSmLetterDistribution) throws Exception {

        boolean response = false;
        if (!canActivateParallelEmails && docSn > 0) {
            emailDAO.updateEmailMsg(session, docSn, msgType, businessUnit);
        }

        GEmailMsgWeb emailRecord = new GEmailMsgWeb();

        emailRecord.setRecipientCode(recipient);
        emailRecord.setRecipientType(recType);
        emailRecord.setMessageType(msgType);
        if (!StringHelper.isNullorEmpty(msgText)) {
            emailRecord.setContent(msgText);
        }

        emailRecord.setRecipntEmailAddr(recipntEmail);
        emailRecord.setPrimaryLogins(primaryLogins);
        emailRecord.setCcLogins(ccLogins);
        emailRecord.setBusinessUnit(businessUnit);
        emailRecord.setReportType(aReportType);
        emailRecord.setDocumentSn(docSn);
        emailRecord.setMessageMtsn(mtsn);
        
        emailRecord.setrStatus("A");
        emailRecord.setEnteredDate(dateUtils.getCurrentUTCDate());
        emailRecord.setSubject(subject);
        emailRecord.setSiteCode(siteCode);

        if(isFromSmLetterDistribution && !StringHelper.isNullorEmpty(recipntEmail)) {
            ReportResponseDTO reportResponse = new ReportResponseDTO(attachment, attachmentName);
            BaseReportDTO baseReportDTO = new BaseReportDTO();
            baseReportDTO.setEmailTo(recipntEmail);
            baseReportDTO.setEmailCc(ccLogins);
            baseReportDTO.setEmailSubject(subject);
            baseReportDTO.setEmailBody(msgText);
            baseReportDTO.setBusinessUnit(businessUnit);
            baseReportDTO.setMessageType(msgType);
            response = writeEmailRecordForSmLetterDistribution(reportResponse, baseReportDTO);
            if(response) {
                emailRecord.setrStatus("D");
                emailRecord.setBothMessageText("Successfully Sent");
                emailRecord.setSentDate(dateUtils.getCurrentUTCDate());
                emailDAO.insertEmailMsg(session, emailRecord);
            }
        }
        if(!isFromSmLetterDistribution) {
            emailDAO.insertEmailMsg(session, emailRecord);
        }

        if(hasAttachment){
            attachmentsDAO.insertEmailAttachment(session, emailRecord.getMsgId(), attachment, attachmentName, businessUnit);
        }
        return response;
    }
    
    private boolean canReceiveEmail(AcIds record, String moduleToEmail) {
        boolean canReceiveEmail = true;
        
        if (!StringHelper.isNullorEmpty(moduleToEmail) && !"SPC".equals(moduleToEmail)) {
            String propertyName = "receive" + moduleToEmail + "Email";

            canReceiveEmail = PropertyHelper.checkPropertyValueByName(record, propertyName, "T");
        }
        
        return canReceiveEmail;
    }
    
    private AcIds getLoginInfo(String aLoginId, String moduleToEmail) {
        AcIds record = businessUnitDAO.getAcIds(aLoginId);
        
        if (!canReceiveEmail(record, moduleToEmail)) {
            record = null;
        }

        return record;
    }
    
    private String generateCaEmailText(String documentNumber, String status, String businessUnit, 
                                        String whoResp, String whoRespFormattedName, String whoRespEmail, String loginId, String whoByFormattedName,
                                        String whoByEmail, Date dateResponseDue,
                                    Date dateExtended, Date dateActionDue ) throws SQLException{
        StringBuilder emailText = new StringBuilder(512);
        emailText.append("CA document ").append(documentNumber);

        emailText.append(" is at Status ").append(status)
          .append(" in Business Unit ").append(businessUnit)
          .append(" was assigned to ").append(whoResp)
          .append(" ( ").append(whoRespFormattedName);
        
        if (!StringHelper.isNullorEmpty(whoRespEmail)) {
            emailText.append(" - ").append(whoRespEmail);
        }
        
        emailText.append(" ) ");
        
        emailText.append(" by ").append(loginId).append(" ( ").append(whoByFormattedName);
        
        if (!StringHelper.isNullorEmpty(whoByEmail)) {
            emailText.append(" - ").append(whoByEmail);
        }        
        
        emailText.append(" ) ");
        
        emailText.append(" on ").append(dateUtils.getCurrentUTCDate().toString());
        
        emailText.append(" with Date Response Due = ").append(dateResponseDue);
        
        emailText.append(" and Date Extended = ").append(dateExtended);

        emailText.append(" and Date Action Due = ").append(dateActionDue);
        
        return emailText.toString();
    }
    

    private String generateNcTaskPlanEmailText(String documentNumber, String whoResp, Date dateActionDue, Date dateToday, String taskPlan, String taskPlanDesc){
        StringBuilder emailText = new StringBuilder(512);
        emailText.append("NC document ").append(documentNumber);
        
        emailText.append(" Task Plan task ").append(taskPlan).append(" (").append(taskPlanDesc)
                .append(") was assigned to ").append(whoResp).append(" on ").append(dateToday.toString());
        
        if(!isNull(dateActionDue)){
            emailText.append(" with Date Action Due = ").append(dateActionDue);
        }
        return emailText.toString();    
    }
    
    private String generateCaTaskPlanEmailText(String documentNumber, String whoResp, Date dateActionDue, Date dateToday, String taskPlan, String taskPlanDesc){
        String emailText = "CA document" + " " + documentNumber;
        
        emailText = emailText + " Task Plan task " + taskPlan + " (" + taskPlanDesc + ") was assigned to " + whoResp + " on " + dateToday.toString();
        
        if(!isNull(dateActionDue)){
            emailText = emailText + " with Date Action Due = " + dateActionDue;
        }
        return emailText;    
    }
    
    private String generateNcEmailText(String documentNumber, String value, BigDecimal qtyNc, String status, String businessUnit, 
                                        String whoResp, String whoRespFormattedName, String whoRespEmail, String loginId, String whoByFormattedName,
                                        String whoByEmail, String memoText, long mtsn) throws Exception {
        StringBuilder emailText = new StringBuilder(512);
        emailText.append("NC document ").append(documentNumber);
        
        if (!StringHelper.isNullorEmpty(value)) {
            emailText.append(value);
        }
        
        emailText.append(" Quantity NC ").append(qtyNc.toString());
        
        emailText.append(" at Status ").append(status)
          .append(" in Business Unit ").append(businessUnit)
          .append(" was assigned to ").append(whoResp).append(" ( ").append(whoRespFormattedName);
        
        if (!StringHelper.isNullorEmpty(whoRespEmail)) {
            emailText.append(" - ").append(whoRespEmail);
        }
        
        emailText.append(" ) ");
        
        emailText.append(" by ").append(loginId).append(" ( ").append(whoByFormattedName);
        
        if (!StringHelper.isNullorEmpty(whoByEmail)) {
            emailText.append(" - ").append(whoByEmail);
        }        
        
        emailText.append(" ) ");
        
        emailText.append(" on ").append(dateUtils.getCurrentUTCDate().toString());
        
        if ((StringHelper.isNullorEmpty(memoText)) && mtsn == 0) {
            emailText.append(" without comment.");
        } else {
            emailText.append(" with the following comments: ").append(memoText);    
        }
        
        return emailText.toString();
    }
    
    private String generateChEmailText(String documentNumber, String value, BigDecimal qtyCh, String status, String businessUnit, 
                                        String whoResp, String whoRespFormattedName, String whoRespEmail, String loginId, String whoByFormattedName,
                                        String whoByEmail, String memoText, long mtsn) throws Exception {
        String emailText = "CH document" + " " + documentNumber;
        
        if (!StringHelper.isNullorEmpty(value)) {
            emailText = emailText + value;
        }
        
        emailText = emailText + " Complaint Qty " + (isNull(qtyCh) ? "0" : qtyCh.toString());
        
        emailText = emailText + " at Status " + status +
          " in Business Unit " +  businessUnit +
          " was assigned to " +  whoResp +
          " ( " + whoRespFormattedName;
        
        if (!StringHelper.isNullorEmpty(whoRespEmail)) {
            emailText = emailText + " - " + whoRespEmail;
        }
        
        emailText = emailText + " ) ";
        
        emailText = emailText + " by " + loginId + " ( " + whoByFormattedName;
        
        if (!StringHelper.isNullorEmpty(whoByEmail)) {
            emailText = emailText + " - " + whoByEmail;
        }        
        
        emailText = emailText + " ) ";
        
        emailText = emailText + " on " + dateUtils.getCurrentUTCDate().toString();
        
        if ((StringHelper.isNullorEmpty(memoText)) && mtsn == 0) {
            emailText = emailText + " without comment.";
        } else {
            emailText = emailText + " with the following comments: " + memoText;    
        }
        
        return emailText;
    }
    
    private String generateSiEmailText(String documentNumber, String memoText, String whoResp,String whoRespFormattedName,String whoRespEmail,String loginId,String whoByFormattedName,
            String whoByEmail,Date dateResponseDue) throws Exception{
        
        String emailText = "Source Inspection " + documentNumber +
        " for " + memoText + " has been assigned to " + whoResp + " ( " + whoRespFormattedName + " ) " + whoRespEmail +
        " by " + loginId + " ( " + whoByFormattedName + whoByEmail + " ) " + " on " +  dateUtils.getCurrentUTCDate().toString() + " with Date Response Due on" + dateResponseDue;
        
        return emailText;
        
    }
    
    private String generateAmEmailText(String documentNumber, String whoResp, String whoRespFormattedName,String whoRespEmail,String loginId,String whoByFormattedName,
            String whoByEmail) throws Exception{
        StringBuilder emailText = new StringBuilder(1024);
        emailText.append("Audit ");
        emailText.append(documentNumber);
        emailText.append(" has been assigned to ");
        emailText.append(whoResp);
        emailText.append(" ( "); 
        emailText.append(whoRespFormattedName);
        emailText.append(" ) ");
        emailText.append(whoRespEmail);
        emailText.append(" by ");
        emailText.append(loginId);
        emailText.append(" ( ");
        emailText.append(whoByFormattedName);
        emailText.append(whoByEmail); 
        emailText.append(" ) ");
        emailText.append(" on ");
        emailText.append(dateUtils.getCurrentUTCDate().toString());
        
        return emailText.toString();
        
    }

    private String generateSpcEmailText(String documentNumber, String status, String businessUnit, 
                                        String loginId, String whoByFormattedName,
                                        String whoByEmail ) throws SQLException{
        StringBuffer sb = new StringBuffer(512);
        
        String[] documentParts = documentNumber.split(" ");
        
        sb.append("SPC criterion ");
        sb.append(documentParts[0]);
        sb.append(" and SPC session ");
        sb.append(documentParts[1]);
        sb.append(" in Business Unit ");
        sb.append(businessUnit);
        sb.append(" had the following control failures in response to data point(s) entered by ");
        sb.append(loginId);
        sb.append(" ( ");
        sb.append(whoByFormattedName);
        
        if (!StringHelper.isNullorEmpty(whoByEmail)) {
            sb.append(" - ");
            sb.append(whoByEmail);
        }        
        
        sb.append(" )  on ");
        sb.append(dateUtils.getCurrentUTCDate().toString());
        sb.append(":\n");
        
        List<String> events = Arrays.asList(status.split(" "));

        if (events.contains("XBAR_WECO_1_OUTSIDE_ZONE_A")) {
            sb.append("1 X bar subgroup outside Zone A\n");
        }
        if (events.contains("XBAR_WECO_2_OF_3_SUCC_IN_ZONE_A")) {
            sb.append("2 out of 3 successive X bar subgroups in or beyond Zone A\n");
        }
        if (events.contains("XBAR_WECO_4_OF_5_SUCC_IN_ZONE_B")) {
            sb.append("4 out of 5 successive X bar subgroups in or beyond Zone B\n");
        }
        if (events.contains("XBAR_WECO_8_SUCC_IN_ZONE_C")) {
            sb.append("8 successive X bar subgroups on one side of Zone C\n");
        }
        if (events.contains("XBAR_WECO_6_CONS_TREND")) {
            sb.append("6 consecutive X bar subgroups trending up or down\n");
        }
        if (events.contains("XBAR_WECO_14_CONS_ALT")) {
            sb.append("14 consecutive X bar subgroups on alternating sides\n");
        }
        if (events.contains("XBAR_WECO_8_CONS_NOT_IN_ZONE_C")) {
            sb.append("8 consecutive X bar subgroups not in Zone C\n");
        }
        if (events.contains("XBAR_WECO_15_CONS_IN_ZONE_C")) {
            sb.append("15 consecutive X bar subgroups in Zone C\n");
        }
        if (events.contains("RANGE_WECO_1_OUTSIDE_ZONE_A")) {
            sb.append("1 range subgroup outside Zone A\n");
        }
        if (events.contains("RANGE_WECO_2_OF_3_SUCC_IN_ZONE_A")) {
            sb.append("2 out of 3 successive range subgroups in or beyond Zone A\n");
        }
        if (events.contains("RANGE_WECO_4_OF_5_SUCC_IN_ZONE_B")) {
            sb.append("4 out of 5 successive range subgroups in or beyond Zone B\n");
        }
        if (events.contains("RANGE_WECO_8_SUCC_IN_ZONE_C")) {
            sb.append("8 successive range subgroups on one side of Zone C\n");
        }
        if (events.contains("RANGE_WECO_6_CONS_TREND")) {
            sb.append("6 consecutive range subgroups trending up or down\n");
        }
        if (events.contains("RANGE_WECO_14_CONS_ALT")) {
            sb.append("14 consecutive range subgroups on alternating sides\n");
        }
        if (events.contains("RANGE_WECO_8_CONS_NOT_IN_ZONE_C")) {
            sb.append("8 consecutive range subgroups not in Zone C\n");
        }
        if (events.contains("RANGE_WECO_15_CONS_IN_ZONE_C")) {
            sb.append("15 consecutive range subgroups in Zone C\n");
        }

        return sb.toString();
    }

    @Transactional
    public boolean writeEmailRecordForReports(ReportResponseDTO reportResponse, BaseReportDTO req) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            res = writeEmailRecordForReports(session, reportResponse, req);
            tx.commit();
            session.close();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    public boolean writeEmailRecordForReports(Session session, ReportResponseDTO reportResponse, BaseReportDTO req) throws Exception {
        GEmailMsgWeb emailRecord = new GEmailMsgWeb();

        emailRecord.setRecipientType("U");
        emailRecord.setRecipientCode(req.getEmailTo());
        /*if (!StringHelper.isNullorEmpty(req.getEmailBody())) {
            if (req.getEmailBody().length() > 255) {
                emailRecord.setMessageText(req.getEmailBody().substring(0, 255));
                if (req.getEmailBody().length() <= 510) {
                    emailRecord.setMessageText2(req.getEmailBody().substring(255, req.getEmailBody().length()));
                } else {
                    emailRecord.setMessageText2(req.getEmailBody().substring(255, 490) + " [Message Too Large]");
                }
            } else {
                emailRecord.setMessageText(req.getEmailBody());
            }
        }*/
        if (!StringHelper.isNullorEmpty(req.getEmailBody())) {
                emailRecord.setContent(req.getEmailBody());
        }
        emailRecord.setRecipntEmailAddr(req.getEmailTo());
        if(!StringHelper.isNullorEmpty(req.getEmailCc())) {
            emailRecord.setCcEmailAddr(req.getEmailCc());
        }

        emailRecord.setMessageType(req.getMessageType());
        emailRecord.setMessageMtsn(0);
        emailRecord.setBusinessUnit(req.getBusinessUnit());


        Date today = dateUtils.getCurrentUTCDate();
        emailRecord.setEnteredDate(today);
        if(!StringHelper.isNullorEmpty(req.getEmailSubject())) {
            emailRecord.setSubject(req.getEmailSubject());
        }

        if(!StringHelper.isNullorEmpty(req.getEmailFrom())) {
            emailRecord.setFromEmail(req.getEmailFrom());
        }

        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, req.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        } else {
            return false;
        }
        try {
            SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(
                    emailOptions, dateUtils.getCurrentUTCDate(), reportResponse.getAttachment(), true, reportResponse.getFilename(), req.getEmailTo(), req.getEmailFrom(), null, 
                    req.getEmailSubject(), req.getEmailBody(), false, req.getEmailCc()
            );
            EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, notificationService,
                    notificationTemplateService, emailMsgWebDAO);
            ExecutorService executor = executorService.getInstance();
            Future<Boolean> emailSendingFuture = executor.submit(emailSendingService);
            emailSendingFuture.get();
            emailRecord.setrStatus("D");
            emailRecord.setBothMessageText("Successfully Sent");
        } catch (Exception ex) {
            ex.printStackTrace();
            emailRecord.setBothMessageText("Error processing Report email.\n" + ex.getMessage());
            emailRecord.setrStatus("E");
        }

        emailRecord.setSentDate(today);
        emailDAO.insertEmailMsg(session, emailRecord);
        attachmentsDAO.insertEmailAttachment(session, emailRecord.getMsgId(), reportResponse.getAttachment(), reportResponse.getFilename(), emailRecord.getBusinessUnit());
        return true;

    }

    @Transactional
    public boolean writeEmailRecordForSmLetterDistribution(ReportResponseDTO reportResponse, BaseReportDTO req) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            res = writeEmailRecordForSmLetterDistribution(session, reportResponse, req);
            tx.commit();
            session.close();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    public boolean writeEmailRecordForSmLetterDistribution(Session session, ReportResponseDTO reportResponse, BaseReportDTO req) throws Exception {
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, req.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        } else {
            return false;
        }
        try {
            SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(
                    emailOptions, dateUtils.getCurrentUTCDate(), reportResponse.getAttachment(), true, reportResponse.getFilename(), req.getEmailTo(), 
                    null, null,
                    req.getEmailSubject(), req.getEmailBody(), false, req.getEmailCc()
            );
            EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, notificationService, notificationTemplateService, emailMsgWebDAO);
            ExecutorService executor = executorService.getInstance();
            Future<Boolean> emailSendingFuture = executor.submit(emailSendingService);
            Boolean response = emailSendingFuture.get();
            return response.booleanValue();
        } catch (Exception ex) {
            if (ex.getClass() == SendFailedException.class) {
                SendFailedException sendFailedException = (SendFailedException) ex;
                if (sendFailedException.getInvalidAddresses() != null && sendFailedException.getInvalidAddresses().length > 0) {
                    System.out.println(sendFailedException.getInvalidAddresses()[0].toString());
                }
                return false;
            }
            return false;
        }
    }

    public boolean writeEmailRecordForServerLogs(Session session, List<EmailAttachmentDTO> serverLogFiles, BaseReportDTO req) throws Exception {
        GEmailMsgWeb emailRecord = new GEmailMsgWeb();

        emailRecord.setRecipientType("U");
        emailRecord.setRecipientCode(req.getEmailTo());

        if (!StringHelper.isNullorEmpty(req.getEmailBody())) {
            emailRecord.setContent(req.getEmailBody());
        }
        emailRecord.setRecipntEmailAddr(req.getEmailTo());
        if(!StringHelper.isNullorEmpty(req.getEmailCc())) {
            emailRecord.setCcEmailAddr(req.getEmailCc());
        }

        emailRecord.setMessageType(req.getMessageType());
        emailRecord.setMessageMtsn(0);
        emailRecord.setBusinessUnit(req.getBusinessUnit());


        Date today = dateUtils.getCurrentUTCDate();
        emailRecord.setEnteredDate(today);
        if(!StringHelper.isNullorEmpty(req.getEmailSubject())) {
            emailRecord.setSubject(req.getEmailSubject());
        }

        if(!StringHelper.isNullorEmpty(req.getEmailFrom())) {
            emailRecord.setFromEmail(req.getEmailFrom());
        }

        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, req.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        } else {
            return false;
        }

        try {
//            InterfaceReportsMailDAO.sendMail(serverLogFiles,
//                    req.getEmailTo(), req.getEmailCc(), dateUtils.getCurrentUTCDate(), emailOptions, req.getEmailBody(),
//                    agentInfo.getBusinessUnit(), req.getEmailSubject(), req.getEmailFrom());
//            emailRecord.setrStatus("D");
//            emailRecord.setBothMessageText("Successfully Sent");
        } catch (Exception ex) {
            ex.printStackTrace();
            emailRecord.setBothMessageText("Error processing Report email.\n" + ex.getMessage());
            emailRecord.setrStatus("E");
        }

//        emailRecord.setSentDate(today);
//        emailDAO.insertEmailMsg(session, emailRecord);
//        attachmentsDAO.insertEmailAttachment(session, emailRecord.getMsgId(), reportResponse.getAttachment(), reportResponse.getFilename(), emailRecord.getBusinessUnit());
        return true;

    }
}

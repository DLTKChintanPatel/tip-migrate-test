// LINT_TAG C09D548E1D89656BEA641513F3700B972D3A3BF0222CF39000EB856C24102C16
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SubscriptionDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dao.TmPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.TrainingManagementDAO;
import com.tiptech.tipqadatamodel.domain.AcIdAssociation;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.ActionItem;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChProductStd;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.ConditionalFormat;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.domain.TEscalationOptions;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupToLoginDTO;
import com.tiptech.tipqadatamodel.dto.ApqSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.DmSubscriptionDTO;
import com.tiptech.tipqadatamodel.dto.EmailResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.RskSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.RskTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.SfeWoOpStepNotificationDTO;
import com.tiptech.tipqadatamodel.dto.SnAllLogEventInfoDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryRecordDTO;
import com.tiptech.tipqadatamodel.dto.UpdateLotTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateSnTransactionRecordRequestDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationDTO;
import com.tiptech.tipqadatamodel.dto.ViewTransactionDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MODULE_NAME;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.EmailNotificationSuccessOrErrorMessageDTO;
import com.tiptech.tipqaservices.dto.GetNotificationTemplateRequestDTO;
import com.tiptech.tipqaservices.dto.GetNotificationTemplateResponseDTO;
import com.tiptech.tipqaservices.dto.LowerConfigurationDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.SNLowerLevelUpdateEmailDTO;
import com.tiptech.tipqaservices.dto.SaveNotificationTemplateDTO;
import com.tiptech.tipqaservices.dto.SendEmailInfoDTO;
import com.tiptech.tipqaservices.dto.TmNotificationTemplateFieldsDTO;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;
import java.util.logging.Level;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "NotificationTemplateService")
@Scope("singleton")
public class NotificationTemplateService {

    final static Logger logger = LogManager.getLogger(NotificationTemplateService.class);

    final static String MAILSEP = ";";

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private FindPersonOrApprGrpDAO findPersonOrApprGrpDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private SubscriptionDAO subscriptionDAO;

    @Autowired
    private SupplierDAO supplierDAO;

    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;

    @Autowired
    private EmailMsgWebDAO emailMsgWebDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private TrainingManagementDAO trainingManagementDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private SnSetupDAO snSetupDAO;
    
    @Autowired
    private ThreadExecutorService executorService;

    @Autowired
    private  NotificationService notificationService;

    @Autowired
    private  NotificationTemplateService notificationTemplateService;

    @Autowired
    private OAuthTokenService oAuthTokenService;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    TmPersonnelDAO tmPersonnelDAO;

    @Autowired
    DMDocumentDAO dmDocumentDAO;


    public GetNotificationTemplateResponseDTO getNotificationTemplates(GetNotificationTemplateRequestDTO request) {
        GetNotificationTemplateResponseDTO response = new GetNotificationTemplateResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        response.setNotificationTemplateList(
                notificationTemplateDAO.getNotificationTemplates(request.getModuleType(), businessUnitList));
        return response;
    }

    public SaveNotificationTemplateDTO saveNotificationTemplate(
            SaveNotificationTemplateDTO request) throws SQLException, InvalidParameterException, IOException {
        SaveNotificationTemplateDTO response = new SaveNotificationTemplateDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        GNotificationTemplate template = request.getTemplate();
        GNotificationTemplate existingTemplate = notificationTemplateDAO.getNotificationTemplate(
                template.getDescription(), template.getModuleType(), businessUnitList);
        if (template.getgNotificationTemplatePk() == 0 && existingTemplate != null) {
            response.setMessage("A_DUPLICATE_NOTIFICATION_TEMPLATE_EXISTS_PLEASE_REENTER");
        } else {
            template.setDateRevised(dateUtils.getCurrentUTCDate());
            template.setRevisedBy(userInfo.getLoginId());
            if (request.isContentEdited()) {
                template.setContentText(request.getContent());
            }
            notificationTemplateDAO.saveNotificationTemplate(template);
            response.setTemplate(
                    notificationTemplateDAO.getNotificationTemplate(template.getDescription(), template.getModuleType(),
                            businessUnitList));
        }
        return response;
    }

    public SaveNotificationTemplateDTO deleteNotificationTemplate(SaveNotificationTemplateDTO request) {
        SaveNotificationTemplateDTO response = new SaveNotificationTemplateDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        businessUnitList.clear();
        businessUnitList.add(request.getBusinessUnit());
        GNotificationTemplate template = request.getTemplate();
        GNotificationTemplate existingTemplate = notificationTemplateDAO.getNotificationTemplate(
                template.getDescription(), template.getModuleType(), businessUnitList);
        if (template.getgNotificationTemplatePk() > 0 && existingTemplate != null) {
            boolean isRelatedToRecordType = false;
            String relatedModuleType = "";
            String relatedRecordType = "";
            switch (template.getModuleType()) {
                case "DM":
                    relatedModuleType = "DM";
                    relatedRecordType = notificationTemplateDAO.getDmRecordTypeRelatedToTemplate(existingTemplate,
                            businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "NC":
                    relatedModuleType = "NC";
                    relatedRecordType = notificationTemplateDAO.getNcRecordTypeRelatedToTemplate(existingTemplate,
                            businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "CH":
                    relatedModuleType = "CH";
                    relatedRecordType = notificationTemplateDAO.getCcRecordTypeRelatedToTemplate(existingTemplate,
                            businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "CA":
                    relatedModuleType = "CA";
                    relatedRecordType = notificationTemplateDAO.getCARecordTypeRelatedToTemplate(existingTemplate,
                            businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "AM":
                    relatedModuleType = "AM";
                    relatedRecordType = notificationTemplateDAO.getAmRecordTypeRelatedToTemplate(existingTemplate,
                            businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                case "GT":
                    relatedModuleType = "GT";
                    relatedRecordType = notificationTemplateDAO.getGtRecordTypeRelatedToTemplate(existingTemplate,
                            businessUnitList);
                    isRelatedToRecordType = relatedRecordType != null;
                    break;
                default:
                    //do nothing
                    break;
            }
            if (isRelatedToRecordType) {
                response.setMessage(
                        "THIS_NOTIFICATION_TEMPLATE_IS_USED_IN_THE_FOLLOWING_MODULETYPE_TYPES_RECORDTYPE_CANNOT_DELETE");
                response.setModuleType(relatedModuleType);
                response.setRecordType(relatedRecordType);
            } else {
                notificationTemplateDAO.deleteNotificationTemplate(existingTemplate);
            }
        }
        return response;
    }

    public GEmailMsgWeb createEmailMsgWeb(GNotificationTemplate template, String recipient, String rtype,
                                          String primaryLogins, String ccLogins, String email1, String email2,
                                          String cc1, String cc2, Date today, boolean escalation) {
        template.setContentText(replaceNonBreakingSpaces(template.getContentText()));

        GEmailMsgWeb emailMsg = new GEmailMsgWeb();
        if(recipient.length() > 30) {
            recipient = recipient.substring(0, 27) + "...";
        }
        emailMsg.setRecipientCode(recipient);
        emailMsg.setRecipientType(rtype);
        emailMsg.setRecipntEmailAddr(email1);
        emailMsg.setRecipntEmailAddr2(email2);
        String messageType = escalation ? "ESC" + template.getModuleType() : template.getModuleType();
        emailMsg.setMessageType(messageType);
        emailMsg.setMessageText("");
        emailMsg.setComments("");
        emailMsg.setEnteredDate(today);
        emailMsg.setSentDate(null);
        emailMsg.setrStatus("A");
        emailMsg.setBusinessUnit(template.getBusinessUnit());
        emailMsg.setMessageText2(null);
        emailMsg.setReportType(null);
        emailMsg.setPrimaryLogins(primaryLogins);
        emailMsg.setCcLogins(ccLogins);
        emailMsg.setCcEmailAddr(cc1);
        emailMsg.setCcEmailAddr2(cc2);
        emailMsg.setMessageMtsn(0);
        emailMsg.setDocumentSn(null);
        emailMsg.setSiteCode(null);
        emailMsg.setContent(template.getContentText());
        emailMsg.setSubject(template.getSubject());
        emailMsg.setFromEmail(template.getFromEmail());
        return emailMsg;
    }

    public GEmailMsgWeb createEmailMsgWeb(GNotificationTemplate template, AcIds toUser, List<String> emailAddresses,
                                          Date today, boolean escalation) {
        template.setContentText(replaceNonBreakingSpaces(template.getContentText()));

        GEmailMsgWeb emailMsg = new GEmailMsgWeb();
        emailMsg.setRecipientCode(toUser.getLoginid());
        emailMsg.setRecipientType("U");
        emailMsg.setRecipntEmailAddr(String.join(";", emailAddresses));
        String messageType = escalation ? "ESC" : "";
        messageType = messageType + template.getModuleType();
        emailMsg.setMessageType(messageType);
        emailMsg.setMessageText("");
        emailMsg.setComments("");
        emailMsg.setEnteredDate(today);
        emailMsg.setSentDate(null);
        emailMsg.setrStatus("A");
        emailMsg.setBusinessUnit(template.getBusinessUnit());
        emailMsg.setMessageText2(null);
        emailMsg.setReportType(null);
        emailMsg.setPrimaryLogins(toUser.getLoginid());
        emailMsg.setCcLogins(null);
        emailMsg.setCcEmailAddr(null);
        emailMsg.setMessageMtsn(0);
        emailMsg.setRecipntEmailAddr2(null);
        emailMsg.setCcEmailAddr2(null);
        emailMsg.setDocumentSn(null);
        emailMsg.setSiteCode(null);
        emailMsg.setContent(template.getContentText());
        emailMsg.setSubject(template.getSubject());
        emailMsg.setFromEmail(template.getFromEmail());
        return emailMsg;
    }

    public Future<Boolean> sendEmailAndInsertLogEmail(GEmailMsgWeb emailMsg, Date today, String errorMsgHeader,
                                              String successMessage, TEmailOptions emailOptions) {
        Future<Boolean> emailSendingFuture = null;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            emailSendingFuture = sendEmailAndInsertLogEmail(session, emailMsg, today, errorMsgHeader, successMessage, emailOptions);

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
            emailSendingFuture = CompletableFuture.completedFuture(false);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return emailSendingFuture;
    }

    public Future<Boolean> sendEmailAndInsertLogEmail(Session session, GEmailMsgWeb emailMsg, Date today,
                                              String errorMsgHeader, String successMessage,
                                              TEmailOptions emailOptions) throws ExecutionException, InterruptedException {
        ExecutorService executor = executorService.getInstance();
        SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(emailMsg, emailOptions, errorMsgHeader, successMessage, today, true, false, false, false);
        EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, session, notificationService, notificationTemplateService, emailMsgWebDAO, oAuthTokenService);
        Future<Boolean> emailSendingFuture = executor.submit(emailSendingService);
        return emailSendingFuture;
    }

    public String getNCEmailSuccessfulMessage(Nonconform ncRecord, String templateDescription) {
        String msg = "Successfully Sent <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> " +
                "Notification Template <NT>";
        msg = msg.replace("<RT>", "Nonconformance");
        msg = msg.replace("<RN>", ncRecord.getNcnumber());
        msg = msg.replace("<USER>", ncRecord.getNcWhoResp());
        msg = msg.replace("<NT>", templateDescription);
        return msg;
    }

    public String getNCEmailErrorTextHeader(Nonconform ncRecord, String templateDescription) {
        String errorMsg = "Error Processing <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> " +
         "Notification Template <NT>\n" + "\n";
        errorMsg = errorMsg.replace("<RT>", "Nonconformance");
        errorMsg = errorMsg.replace("<RN>", ncRecord.getNcnumber());
        errorMsg = errorMsg.replace("<USER>", ncRecord.getNcWhoResp());
        errorMsg = errorMsg.replace("<NT>", templateDescription);
        return errorMsg;
    }


    public EmailResponseDTO writeEmailRecordForNc(Nonconform ncRecord, String templateDescription, String comments,
                                                  boolean escalation, boolean sendToSupervisor, boolean isProcessing) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        String toId = "";
            if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(ncRecord.getLastEscLoginid(), ncRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = ncRecord.getNcWhoResp();
        }
        if (!isNullorEmpty(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(ncRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                response = false;
                showErrorLogForInactiveApprovalGroups("NC", toId, escalation, ncRecord.getBusinessUnit(), ncRecord.getNcWhoResp(), "G");
            } else {
                response = writeEmailRecordForNc(ncRecord, templateDescription, comments, escalation, toId, "", isProcessing, false, false, null, null);
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
            emailResponse.setSentSuccess(true);
        }
        if(toId != null && !TipUtils.isApprovalGroup(toId)) {
            acIds = businessUnitDAO.getAcIds(toId);
        }
        if (response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        return emailResponse;
    }

    private String formatWhoResp(Set<String> primaryLogins, Map<String, String> emailByLogin,
                                 Map<String, String> nameByLogin) {
        StringBuilder sb = new StringBuilder(512);
        String delim = "";
        for (String login : primaryLogins) {
            sb.append(delim);
            List<String> slist = new ArrayList();
            slist.add(nameByLogin.get(login));
            slist.add(emailByLogin.get(login));
            sb.append(StringHelper.getConcatenatedString(slist, " - "));

            if (delim.isEmpty()) {
                delim = ", ";
            }
        }
        return sb.toString();
    }

    private void approvalGroupLogins(Session session, String apprGroup, String bu,
                                     Set<String> primaryLogins, Set<String> ccLogins, Map<String, String> emailByLogin,
                                     Map<String, String> nameByLogin, int level, boolean forceCC) {
        approvalGroupLogins(session, apprGroup, bu, primaryLogins, ccLogins, emailByLogin, nameByLogin, level, forceCC,
                MODULE_NAME.NC);
    }

    private void approvalGroupLogins(Session session, String apprGroup, String bu,
                                     Set<String> primaryLogins, Set<String> ccLogins, Map<String, String> emailByLogin,
                                     Map<String, String> nameByLogin, int level, boolean forceCC,
                                     MODULE_NAME moduleName) {
        approvalGroupLogins(session, apprGroup, bu, primaryLogins, ccLogins, emailByLogin, nameByLogin, level, forceCC,
                moduleName, false);
    }
    private void approvalGroupLogins(Session session, String apprGroup, String bu,
                                     Set<String> primaryLogins, Set<String> ccLogins, Map<String, String> emailByLogin,
                                     Map<String, String> nameByLogin, int level, boolean forceCC,
                                     MODULE_NAME moduleName, boolean appliesApprovals) {
        approvalGroupLogins(session, apprGroup, bu, primaryLogins, ccLogins, emailByLogin, nameByLogin, level, forceCC,
                moduleName, appliesApprovals, false);
    }

    private void approvalGroupLogins(Session session, String apprGroup, String bu,
                                     Set<String> primaryLogins, Set<String> ccLogins, Map<String, String> emailByLogin,
                                     Map<String, String> nameByLogin, int level, boolean forceCC,
                                     MODULE_NAME moduleName, boolean appliesApprovals, boolean useAsPrimary) {
        List<ApprovalGroupToLoginDTO> approvalGroupLogins = findPersonOrApprGrpDAO.getApprovalGroupToLogins(session,
                apprGroup, moduleName.toString(), bu, true, useAsPrimary, appliesApprovals);
        String login = "";
        if (Objects.nonNull(approvalGroupLogins)) {
            for (ApprovalGroupToLoginDTO dto : approvalGroupLogins) {
                login = dto.getLoginId();
                String fullName = "";

                if (TipUtils.isApprovalGroup(login) && level < 15) {
                    approvalGroupLogins(session, login, bu, primaryLogins, ccLogins, emailByLogin, nameByLogin,
                            level + 1, forceCC, moduleName, appliesApprovals, useAsPrimary);
                } else if (!TipUtils.isApprovalGroup(login)) {
                    emailByLogin.put(login, dto.getEmail());
                    fullName = StringHelper.getConcatenatedString(dto.getFirstName(), dto.getLastName());
                    nameByLogin.put(login, fullName);
                    if (dto.isUseAsPrimary() && !forceCC) {
                        primaryLogins.add(dto.getLoginId());
                    } else {
                        ccLogins.add(dto.getLoginId());
                    }
                }
            }
        }
        ccLogins.removeAll(primaryLogins);
        return;
    }

    private String getPrimaryLoginIdForCa(String apprGroup, String businessUnit) {
        List<ApprovalGroupToLoginDTO> approvalGroupLogins = findPersonOrApprGrpDAO.getApprovalGroupToLogins(null,
                apprGroup, MODULE_NAME.CA.toString(), businessUnit, true, true, false);
        String login = "";
        String primaryLoginId = "";
        if (Objects.nonNull(approvalGroupLogins)) {
            for (ApprovalGroupToLoginDTO dto : approvalGroupLogins) {
                login = dto.getLoginId();
                if (!TipUtils.isApprovalGroup(login)) {
                    if (dto.isUseAsPrimary()) {
                        primaryLoginId =  dto.getLoginId();
                        break;
                    }
                }
            }
        }
        return primaryLoginId;
    }

    private void getNcSubscriptions(long ncsn, String bu, Set<String> subLogins, Map<String, String> emailByLogin,
                                    Map<String, String> nameByLogin) {

        NcSubscriptionListRequestDTO req = new NcSubscriptionListRequestDTO();
        req.setNcsn(ncsn);
        req.setBusinessUnit(bu);
        List<NcSubscriptionInfoDTO> subscriptions = subscriptionDAO.getNcSubscriptionList(null, req, true);
        for (NcSubscriptionInfoDTO dto : subscriptions) {
            String login = dto.getLoginId();
            subLogins.add(login);
            emailByLogin.put(login, dto.getEmail());
            String fullName = StringHelper.getConcatenatedString(dto.getFirstName(), dto.getLastName());
            nameByLogin.put(login, fullName);
        }
    }

    private void getCaSubscriptions(long casn, String bu, Set<String> subLogins, Map<String, String> emailByLogin,
                                    Map<String, String> nameByLogin) {
        CaSubscriptionListRequestDTO req = new CaSubscriptionListRequestDTO();
        req.setCasn(casn);
        req.setBusinessUnit(bu);
        List<CaSubscriptionInfoDTO> subscriptions = subscriptionDAO.getCaSubscriptionList(null, req, true);
        for (CaSubscriptionInfoDTO dto : subscriptions) {
            String login = dto.getLoginId();
            subLogins.add(login);
            emailByLogin.put(login, dto.getEmail());
            String fullName = StringHelper.getConcatenatedString(dto.getFirstName(), dto.getLastName());
            nameByLogin.put(login, fullName);
        }
    }

    private boolean buildEmailStrings(List<String> emails, StringBuilder sb1, StringBuilder sb2, int limit) {
        boolean result = true;
        for (String email : emails) {
            if (email == null) {
                continue;
            }
            if (sb1.length() + email.length() + MAILSEP.length() > limit) {
                if (sb2.length() + email.length() + MAILSEP.length() > limit) {
                    logger.error("email address doesn't fit: " + email);
                    result = false;
                } else {
                    sb2.append(email).append(MAILSEP);
                }
            } else {
                sb1.append(email).append(MAILSEP);
            }
        }
        return result;
    }

    @Transactional
    public boolean writeEmailRecordForNc(Nonconform ncRecord, String templateDescription, String comments,
                                         boolean escalation, String toId, String ccLoginId, boolean isProcessing, boolean doNotCcAssignee, boolean forApprovalRow, List<String> taskCodeList,
                                         GNotificationTemplate notificationTemplateForNcPredispPopup13
                                         ) throws Exception {
        return writeEmailRecordForNc(ncRecord, templateDescription, comments, escalation, toId, ccLoginId, null, isProcessing, doNotCcAssignee, forApprovalRow, taskCodeList, notificationTemplateForNcPredispPopup13);
    }

    @Transactional
    public boolean writeEmailRecordForNc(Nonconform ncRecord, String templateDescription, String comments,
                                         boolean escalation, String toId, String ccLoginId,
                                         String ncTaskPlanAssignTo, boolean isProcessing, boolean doNotCcAssignee, boolean forApprovalRow, List<String> taskCodeList, GNotificationTemplate notificationTemplateForNcPredispPopup13 ) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForNc(session, ncRecord, templateDescription, comments, escalation, toId, ccLoginId,
                    ncTaskPlanAssignTo, isProcessing, doNotCcAssignee, forApprovalRow, taskCodeList, notificationTemplateForNcPredispPopup13);

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    @Transactional
    public boolean writeEmailRecordForMfgPlan(ManufacturingPlanDTO manufacturingPlanDTO, String templateDescription, String toId, boolean forApprovalRow) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForMfgPlan(session, manufacturingPlanDTO, templateDescription, toId, forApprovalRow);

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    @Transactional
    public boolean writeEmailRecordForWorkOrder(GWorkOrders workOrders, ManufacturingPlanDTO manufacturingPlanDTO, String templateDescription, String toId, boolean forApprovalRow) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForWorkOrder(session, workOrders, manufacturingPlanDTO, templateDescription, toId, forApprovalRow);

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    public boolean writeEmailRecordForMfgPlan(Session session, ManufacturingPlanDTO manufacturingPlanDTO, String templateDescription, String toId, boolean forApprovalRow) throws Exception {
        boolean result = false;
        if (manufacturingPlanDTO != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = "Default Mfg. Plan Template";
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(manufacturingPlanDTO.getBusinessUnit());
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, manufacturingPlanDTO.getBusinessUnit(), "CRONS", "EMAIL",
                    "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "PLAN_APPR_TYPE_MFG", businessUnitList);
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(manufacturingPlanDTO.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("PLAN_APPR_TYPE_MFG");
                notificationTemplate.setSubject("TIPQA Alert");
                notificationTemplate.setDescription("Template Not Found");
            }
            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            approvalGroupLogins(session, toId, manufacturingPlanDTO.getBusinessUnit(), primaryLogins, ccLogins, emailByLogin,
                    nameByLogin, 0, false, MODULE_NAME.SFE, forApprovalRow);



            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }
           // primaryLogins.remove(userLogin);
            //ccLogins.remove(userLogin);

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            result = sendMfgPlanEmail(notificationTemplate, templateDescription, false, manufacturingPlanDTO, emailOptions,
                     primaryLogins, ccLogins, emailByLogin, nameByLogin, toId);

        }
        return result;
    }

    public boolean writeEmailRecordForWorkOrder(Session session, GWorkOrders workOrder, ManufacturingPlanDTO manufacturingPlanDTO, String templateDescription, String toId, boolean forApprovalRow) throws Exception {
        boolean result = false;
        if (workOrder != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = "Default Work Order Template";
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(workOrder.getBusinessUnit());
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, workOrder.getBusinessUnit(), "CRONS", "EMAIL",
                    "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "PLAN_APPR_TYPE_WO", businessUnitList);
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(workOrder.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("PLAN_APPR_TYPE_WO");
                notificationTemplate.setSubject("TIPQA Alert");
                notificationTemplate.setDescription("Template Not Found");
            }
            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            approvalGroupLogins(session, toId, workOrder.getBusinessUnit(), primaryLogins, ccLogins, emailByLogin,
                    nameByLogin, 0, false, MODULE_NAME.SFE, forApprovalRow);



            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }
            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            result = sendWorkOrderEmail(notificationTemplate, templateDescription, false, workOrder, manufacturingPlanDTO,
                    emailOptions, primaryLogins, ccLogins, emailByLogin, nameByLogin, toId);

        }
        return result;
    }

    private boolean sendWorkOrderEmail(GNotificationTemplate notificationTemplate,
                                     String templateDescription, boolean escalation, GWorkOrders workOrder, ManufacturingPlanDTO manufacturingPlanDTO,
                                     TEmailOptions emailOptions, Set<String> primaryLogins, Set<String> ccLogins, Map<String,
            String> emailByLogin, Map<String, String> nameByLogin, String respApprGrp) throws Exception {
        logger.debug(nameByLogin);
        if (!primaryLogins.isEmpty()) {
            String rtype = "U";
            //Format assigned to
            String formattedWhoResp = "";
            Set<String> assignedToLogin = new HashSet<>();
            Map<String, String> assignedToEmailByLogin = new HashMap<>();
            Map<String, String> assignedNameByLogin = new HashMap<>();
            approvalGroupLogins(null, respApprGrp, workOrder.getBusinessUnit(), assignedToLogin, new HashSet<>(), assignedToEmailByLogin, assignedNameByLogin, 0, false, MODULE_NAME.SFE);

            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
            //Format assigned to ends

            populateTemplateFieldsForWorkOrder(notificationTemplate, workOrder, manufacturingPlanDTO, emailOptions, formattedWhoResp, respApprGrp);

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("SFE", primaryLogins, true, escalation, workOrder.getBusinessUnit(), workOrder.getWhoModifiedRouting(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("SFE", ccLogins, false, escalation, workOrder.getBusinessUnit(), workOrder.getWhoModifiedRouting(), rtype, notificationTemplate, emailByLogin);

            return sendCommonRecordEmail(notificationTemplate, templateDescription,
                    primaryLogins, ccLogins, emailByLogin,
                    "Work Order", respApprGrp, rtype, workOrder.getPlanNumber()+"",
                    emailOptions, escalation);
        } else {
            return true;
        }
    }



    private boolean sendMfgPlanEmail(GNotificationTemplate notificationTemplate,
                                String templateDescription, boolean escalation, ManufacturingPlanDTO manufacturingPlanDTO,
                                TEmailOptions emailOptions, Set<String> primaryLogins, Set<String> ccLogins, Map<String,
                                String> emailByLogin, Map<String, String> nameByLogin, String respApprGrp) throws Exception {
        logger.debug(nameByLogin);
        if (!primaryLogins.isEmpty()) {
            String rtype = "U";
            //Format assigned to
            String formattedWhoResp = "";
            Set<String> assignedToLogin = new HashSet<>();
            Map<String, String> assignedToEmailByLogin = new HashMap<>();
            Map<String, String> assignedNameByLogin = new HashMap<>();
            approvalGroupLogins(null, respApprGrp, manufacturingPlanDTO.getBusinessUnit(), assignedToLogin, new HashSet<>(), assignedToEmailByLogin, assignedNameByLogin, 0, false, MODULE_NAME.SFE);

            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
            //Format assigned to ends

            populateTemplateFieldsForMfgPlan(notificationTemplate, manufacturingPlanDTO, emailOptions, formattedWhoResp, respApprGrp);

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("SFE", primaryLogins, true, escalation, manufacturingPlanDTO.getBusinessUnit(), manufacturingPlanDTO.getWhoModified(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("SFE", ccLogins, false, escalation, manufacturingPlanDTO.getBusinessUnit(), manufacturingPlanDTO.getWhoModified(), rtype, notificationTemplate, emailByLogin);

            return sendCommonRecordEmail(notificationTemplate, templateDescription,
                    primaryLogins, ccLogins, emailByLogin,
                    "Manufacturing Plan", respApprGrp, rtype, manufacturingPlanDTO.getPlanNumber()+"",
                    emailOptions, escalation);
        } else {
            return true;
        }
    }


    public void sendSingleTaskPlanEmailForNc(Nonconform ncRecord, String notifiTemplate, String assignTo, List<String> taskCodeList) {
        try {
            writeEmailRecordForNc(ncRecord, notifiTemplate, null, false,
                    assignTo, null, false, false, false, taskCodeList, null);
        } catch (Exception ex) {
            java.util.logging.Logger.getLogger(NotificationTemplateService.class.getName()).log(Level.SEVERE,
                    String.format("Email not sent: NC record (%s) , Task Codes (%s)", ncRecord.getNcsn(), String.join(",", taskCodeList)), ex);
        }
    }

    public void sendSingleTaskPlanEmailForCa(Correct caRecord, String notifiTemplate, String assignTo, List<String> taskCodeList) {
        try {
            // Create a minimal CaTaskPlan with just the task codes for template population
            CaTaskPlan caTaskPlan = new CaTaskPlan();
            caTaskPlan.setCorrectCode(String.join(",", taskCodeList));
            caTaskPlan.setAssignTo(assignTo);

            writeEmailRecordForCa(caRecord, notifiTemplate, null, false,
                    assignTo, null, false, null, false, caTaskPlan, false, false);
        } catch (Exception ex) {
            java.util.logging.Logger.getLogger(NotificationTemplateService.class.getName()).log(Level.SEVERE,
                    String.format("Email not sent: CA record (%s) , Task Codes (%s)", caRecord.getCasn(), String.join(",", taskCodeList)), ex);
        }
    }

    public void sendSingleTaskPlanEmailForApq(ApqRecord apqRecord, String notifiTemplate, String assignTo, List<String> taskCodeList) {
        try {
            // Create a minimal ApqTaskPlan with just the task codes for template population
            ApqTaskPlan apqTaskPlan = new ApqTaskPlan();
            apqTaskPlan.setTaskCode(String.join(",", taskCodeList));
            apqTaskPlan.setAssignTo(assignTo);
            apqTaskPlan.setWhoModified(apqRecord.getWhoModified());

            writeEmailRecordForApq(apqRecord, notifiTemplate, null,
                    assignTo, null, false, true, apqTaskPlan, false);
        } catch (Exception ex) {
            java.util.logging.Logger.getLogger(NotificationTemplateService.class.getName()).log(Level.SEVERE,
                    String.format("Email not sent: APQ record (%s) , Task Codes (%s)", apqRecord.getApqsn(), String.join(",", taskCodeList)), ex);
        }
    }

    public void sendSingleTaskPlanEmailForCm(CmRecord cmRecord, String notifiTemplate, String assignTo, List<String> taskCodeList) {
        try {
            // Create a minimal CmTaskPlan with just the task codes for template population
            CmTaskPlan cmTaskPlan = new CmTaskPlan();
            cmTaskPlan.setTaskCode(String.join(",", taskCodeList));
            cmTaskPlan.setAssignTo(assignTo);
            cmTaskPlan.setWhoModified(cmRecord.getWhoModified());

            writeEmailRecordForCm(cmRecord, notifiTemplate, null,
                    assignTo, null, false, true, cmTaskPlan, false);
        } catch (Exception ex) {
            ex.printStackTrace();
            java.util.logging.Logger.getLogger(NotificationTemplateService.class.getName()).log(Level.SEVERE,
                    String.format("Email not sent: CM record (%s) , Task Codes (%s)", cmRecord.getCmsn(), String.join(",", taskCodeList)), ex);
        }
    }

    public void sendSingleTaskPlanEmailForRsk(RskRecord rskRecord, String notifiTemplate, String assignTo, List<String> taskCodeList) {
        try {
            // Create a minimal RskTaskPlanDTO with just the task codes for template population
            RskTaskPlanDTO rskTaskPlanDTO = new RskTaskPlanDTO();
            rskTaskPlanDTO.setRisk(String.join(",", taskCodeList));
            rskTaskPlanDTO.setAssignTo(assignTo);
            rskTaskPlanDTO.setWhoModified(rskRecord.getWhoModified());

            writeEmailRecordForRsk(rskRecord, notifiTemplate, null,
                    assignTo, null, false, true, rskTaskPlanDTO, false);
        } catch (Exception ex) {
            ex.printStackTrace();
            java.util.logging.Logger.getLogger(NotificationTemplateService.class.getName()).log(Level.SEVERE,
                    String.format("Email not sent: RSK record (%s) , Task Codes (%s)", rskRecord.getRsksn(), String.join(",", taskCodeList)), ex);
        }
    }

    public void sendSingleTaskPlanEmailForFme(FmeRecord fmeRecord, String notifiTemplate, String assignTo, List<String> taskCodeList) {
        try {
            // Create a minimal FmeTaskPlanDTO with just the task codes for template population
            FmeTaskPlanDTO fmeTaskPlanDTO = new FmeTaskPlanDTO();
            String joinedActions = String.join(",", taskCodeList);

            fmeTaskPlanDTO.setAction(joinedActions);
            fmeTaskPlanDTO.setAssignTo(assignTo);
            fmeTaskPlanDTO.setWhoModified(fmeRecord.getWhoModified());

            writeEmailRecordForFme(fmeRecord, notifiTemplate, null,
                    assignTo, null, false, true, fmeTaskPlanDTO, false);
        } catch (Exception ex) {
            ex.printStackTrace();
            java.util.logging.Logger.getLogger(NotificationTemplateService.class.getName()).log(Level.SEVERE,
                    String.format("Email not sent: FME record (%s) , Task Codes (%s)", fmeRecord.getFmesn(), String.join(",", taskCodeList)), ex);
        }
    }

    public boolean writeEmailRecordForNc(Session session, Nonconform ncRecord, String templateDescription,
                                         String comments, boolean escalation, String toId,
                                         String ccLoginId, boolean isProcessing, boolean doNotCcAssignee, boolean forApprovalRow, List<String> taskCodeList) throws Exception {
        return writeEmailRecordForNc(session, ncRecord, templateDescription, comments, escalation, toId, ccLoginId,
                null, isProcessing, doNotCcAssignee, forApprovalRow, taskCodeList, null);
}

    public boolean writeEmailRecordForNc(Session session, Nonconform ncRecord, String templateDescription,
                                         String comments, boolean escalation, String toId, String ccLoginId,
                                         String ncTaskPlanAssignTo, boolean isProcessing, boolean doNotCcAssignee, boolean forApprovalRow, List<String> taskCodeList, GNotificationTemplate notificationTemplateForNcPredispPopup13) throws Exception {
        boolean result = false;
        String approvalGrps = "";
        if (ncRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default NC Escalation Template" : "Default NC Notification " +
                 "Template";
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(ncRecord.getBusinessUnit());
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, ncRecord.getBusinessUnit(), "CRONS", "EMAIL",
                    "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "NC", businessUnitList);
            if (notificationTemplateDb == null) {
                templateDescription = escalation ? "Default NC Escalation Template" : "Default NC Notification " +
                        "Template";
                notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session, templateDescription,
                        "NC", businessUnitList);
            }
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if(notificationTemplateForNcPredispPopup13 != null){
                notificationTemplateForNcPredispPopup13.setBusinessUnit(ncRecord.getBusinessUnit());
                notificationTemplateForNcPredispPopup13.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("NC");
                notificationTemplate.setDescription("Template Not Found");
                BeanUtils.copyProperties(notificationTemplateForNcPredispPopup13, notificationTemplate);
            }
            else if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(ncRecord.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("NC");
                notificationTemplate.setSubject(escalation ? "NC Escalation" : "NC Notification");
                notificationTemplate.setDescription("Template Not Found");
            }
            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();
            Set<String> approvalGrpList = new HashSet<>();

            if (StringUtils.isEmpty(toId)) {
                toId = ncRecord.getNcWhoResp();
            }
            String rtype = "U";
            if (TipUtils.isApprovalGroup(toId)) {
                approvalGroupLogins(session, toId, ncRecord.getBusinessUnit(), primaryLogins, ccLogins, emailByLogin,
                        nameByLogin, 0, false, MODULE_NAME.NC, forApprovalRow);
                approvalGrpList.add(toId);
            } else {
                AcIds acIds = businessUnitDAO.getAcIds(session, toId);
                if (acIds != null && "T".equals(acIds.getReceiveNcEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                    primaryLogins.add(toId);
                    emailByLogin.put(toId, acIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                    nameByLogin.put(toId, fullName);
                    if (escalation && !updateCCForEscalation(session, ccLogins,
                            ncTaskPlanAssignTo == null ? ncRecord.getNcWhoResp() : ncTaskPlanAssignTo, toId,
                            ncRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.NC)) {
                        return true;
                    }
                }
            }

            if (!toId.equals(ncRecord.getNcWhoResp()) && !escalation && !doNotCcAssignee && ListUtils.isListNullOrEmpty(taskCodeList)) {
                toId = ncRecord.getNcWhoResp();
                if (TipUtils.isApprovalGroup(toId)) {
                    approvalGroupLogins(session, toId, ncRecord.getBusinessUnit(), primaryLogins, ccLogins,
                            emailByLogin, nameByLogin, 0, false);
                    approvalGrpList.add(toId);
                } else {
                    addEmailFromAcIdForNc(session, toId, primaryLogins, emailByLogin, nameByLogin);
                }
            }

            if (StringUtils.isNotEmpty(ccLoginId)) {
                if (TipUtils.isApprovalGroup(ccLoginId)) {
                    approvalGroupLogins(session, ccLoginId, ncRecord.getBusinessUnit(), primaryLogins, ccLogins,
                            emailByLogin, nameByLogin, 0, true);
                    approvalGrpList.add(toId);
                } else {
                    addEmailFromAcIdForNc(session, ccLoginId, ccLogins, emailByLogin, nameByLogin);
                }
            }

            if(!escalation && "CLS".equals(ncRecord.getNcStatus()) && StringUtils.isNotEmpty(ncRecord.getNcInspector())) {
                NcTypeHistDTO ncTypeObj = ncTypeDAO.getNcTypeHistForBu(ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());
                String authorId = ncRecord.getNcInspector();
                if("T".equals(ncTypeObj.getNotifyAuthorWhenCls()) && !primaryLogins.contains(authorId)) {
                    addEmailFromAcIdForNc(session, authorId, primaryLogins, emailByLogin, nameByLogin);
                }
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }
            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

//            if (primaryLogins.isEmpty() && !ccLogins.isEmpty()) {
//                primaryLogins.addAll(ccLogins);
//                ccLogins.removeAll(ccLogins);
//            }

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            approvalGrps = approvalGrpList.stream().collect(Collectors.joining(" or "));

            result = sendNcEmail(session, notificationTemplate, templateDescription, escalation, ncRecord, emailOptions,
                    rtype, ncTaskPlanAssignTo, comments, primaryLogins, ccLogins, emailByLogin, nameByLogin, taskCodeList, approvalGrps);

            if (!escalation && isProcessing) {
                GNotificationTemplate subscriberNotificationTemplate = new GNotificationTemplate();
                if (notificationTemplateDb != null) {
                    BeanUtils.copyProperties(notificationTemplateDb, subscriberNotificationTemplate);
                } else {
                    subscriberNotificationTemplate.setBusinessUnit(ncRecord.getBusinessUnit());
                    subscriberNotificationTemplate.setContent("");
                    subscriberNotificationTemplate.setContentText("");
                    subscriberNotificationTemplate.setFromEmail("SMTP_USERNAME");
                    subscriberNotificationTemplate.setModuleType("NC");
                    subscriberNotificationTemplate.setSubject(escalation ? "NC Escalation" : "NC Notification");
                    subscriberNotificationTemplate.setDescription("Template Not Found");
                }
                String sep = System.lineSeparator();
                subscriberNotificationTemplate.setContentText(
                        subscriberNotificationTemplate.getContentText() + sep + sep + "Note: You are receiving this " +
                         "message as part of the subscription.");
                Set<String> subscriberLogins = new HashSet<>();
                Map<String, String> subscriberEmailByLogin = new HashMap<>();
                Map<String, String> subscriberNameByLogin = new HashMap<>();
                getNcSubscriptions(ncRecord.getNcsn(), ncRecord.getBusinessUnit(), subscriberLogins,
                        subscriberEmailByLogin, subscriberNameByLogin);
                subscriberLogins.removeAll(primaryLogins);
                subscriberLogins.remove(userLogin);
                result &= sendNcEmail(session, subscriberNotificationTemplate, templateDescription, escalation,
                        ncRecord, emailOptions, rtype, ncTaskPlanAssignTo, comments, subscriberLogins, new HashSet<>(),
                        subscriberEmailByLogin, subscriberNameByLogin, taskCodeList, approvalGrps);
            }
        }
        return result;
    }

    private void addEmailFromAcIdForNc(Session session, String loginId, Set<String> loginSet, Map<String, String> emailByLogin, Map<String, String> nameByLogin) {
        AcIds acIds = businessUnitDAO.getAcIds(session, loginId);
        if (acIds != null && "T".equals(acIds.getReceiveNcEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
            loginSet.add(loginId);
            emailByLogin.put(loginId, acIds.getEmail());
            String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
            nameByLogin.put(loginId, fullName);
        }
    }

    private boolean sendNcEmail(Session session, GNotificationTemplate notificationTemplate,
                                String templateDescription, boolean escalation, Nonconform ncRecord,
                                TEmailOptions emailOptions, String rtype, String ncTaskPlanAssignTo, String comments,
                                Set<String> primaryLogins, Set<String> ccLogins, Map<String, String> emailByLogin,
                                Map<String, String> nameByLogin, List<String> taskCodeList, String approvalGrps) throws Exception {
        logger.debug(nameByLogin);
        if (!primaryLogins.isEmpty()) {
            //Format assigned to
            String formattedWhoResp = "";
            Set<String> assignedToLogin = new HashSet<>();
            Map<String, String> assignedToEmailByLogin = new HashMap<>();
            Map<String, String> assignedNameByLogin = new HashMap<>();
            if(TipUtils.isApprovalGroup(ncRecord.getNcWhoResp())) {
                approvalGroupLogins(null, ncRecord.getNcWhoResp(), ncRecord.getBusinessUnit(), assignedToLogin, new HashSet<>(), assignedToEmailByLogin, assignedNameByLogin, 0, false, MODULE_NAME.NC);
            } else {
                AcIds acIds = businessUnitDAO.getAcIds(ncRecord.getNcWhoResp());
                if (acIds != null && StringUtils.isNotEmpty(acIds.getEmail())) {
                    assignedToLogin.add(ncRecord.getNcWhoResp());
                    assignedToEmailByLogin.put(ncRecord.getNcWhoResp(), acIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                    assignedNameByLogin.put(ncRecord.getNcWhoResp(), fullName);
                }
            }
            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
            //Format assigned to ends

            populateTemplateFieldsForNC(notificationTemplate, ncRecord, comments, emailOptions, formattedWhoResp, taskCodeList, approvalGrps);
            //notificationTemplate.setSubject(populateFieldsForNC(notificationTemplate.getSubject(), ncRecord, true, comments, emailOptions, ncRecord.getNcWhoResp()));

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("NC", primaryLogins, true, escalation, ncRecord.getBusinessUnit(), ncRecord.getNcWhoResp(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("NC", ccLogins, false, escalation, ncRecord.getBusinessUnit(), ncRecord.getNcWhoResp(), rtype, notificationTemplate, emailByLogin);


            String sep = System.lineSeparator();
            String primlog = StringHelper.getConcatenatedString(new ArrayList<String>(primaryLogins), sep);
            if (primlog.length() > 200) {
                primlog = primlog.substring(0, 197) + "...";
            }
            String cclog = StringHelper.getConcatenatedString(new ArrayList<String>(ccLogins), sep);
            if (cclog.length() > 1000) {
                cclog = cclog.substring(0, 997) + "...";
            }

            List<String> toEmails = primaryLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
            List<String> ccEmails = ccLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
            final int limit = 255;
            StringBuilder sb1 = new StringBuilder(limit);
            StringBuilder sb2 = new StringBuilder(limit);
            boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

            String toEmails1 = sb1.toString();
            String toEmails2 = sb2.toString();

            sb1.setLength(0);
            sb2.setLength(0);
            boolean allFitCc = buildEmailStrings(ccEmails, sb1, sb2, limit);

            String ccEmails1 = sb1.toString();
            String ccEmails2 = sb2.toString();

            Date today = dateUtils.getCurrentUTCDate();

            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate,
                    ncTaskPlanAssignTo == null ? ncRecord.getNcWhoResp() : ncTaskPlanAssignTo, rtype, primlog, cclog,
                    toEmails1, toEmails2, ccEmails1, ccEmails2, today, escalation);

            sendEmailAndInsertLogEmail(session, emailMsg, today,
                    getNCEmailErrorTextHeader(ncRecord, templateDescription),
                    getNCEmailSuccessfulMessage(ncRecord, templateDescription), emailOptions);

            return allFit && allFitCc;
        } else {
            return true;
        }
    }

    private boolean sendCHEmail(Session session, GNotificationTemplate notificationTemplate, //NOPMD
                                String templateDescription, boolean escalation, ChIdentification chRecord,
                                TEmailOptions emailOptions, String rtype, String comments,
                                Set<String> primaryLogins, Set<String> ccLogins, Map<String, String> emailByLogin,
                                Map<String, String> nameByLogin) throws SQLException {
        logger.debug(nameByLogin);
        if (!primaryLogins.isEmpty()) {
            populateTemplateFieldsForCH(notificationTemplate, chRecord, comments, emailOptions);

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("CH", primaryLogins, true, escalation, chRecord.getBusinessUnit(), chRecord.getChWhoResp(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("CH", ccLogins, false, escalation, chRecord.getBusinessUnit(), chRecord.getChWhoResp(), rtype, notificationTemplate, emailByLogin);

            String sep = System.lineSeparator();
            String primlog = StringHelper.getConcatenatedString(new ArrayList<String>(primaryLogins), sep);
            if (primlog.length() > 200) {
                primlog = primlog.substring(0, 197) + "...";
            }
            String cclog = StringHelper.getConcatenatedString(new ArrayList<String>(ccLogins), sep);
            if (cclog.length() > 1000) {
                cclog = cclog.substring(0, 997) + "...";
            }

            List<String> toEmails = primaryLogins.stream().map(e -> emailByLogin.get(e)).collect(
                    Collectors.toList());
            List<String> ccEmails = ccLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
            final int limit = 255;
            StringBuilder sb1 = new StringBuilder(limit);
            StringBuilder sb2 = new StringBuilder(limit);
            boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

            String toEmails1 = sb1.toString();
            String toEmails2 = sb2.toString();

            sb1.setLength(0);
            sb2.setLength(0);
            boolean allFitCc = buildEmailStrings(ccEmails, sb1, sb2, limit);

            String ccEmails1 = sb1.toString();
            String ccEmails2 = sb2.toString();

            Date today = dateUtils.getCurrentUTCDate();

            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, chRecord.getChWhoResp(), rtype, primlog,
                    cclog, toEmails1, toEmails2, ccEmails1, ccEmails2, today, escalation);

            sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Complaint Handling", chRecord.getChnumber(),
                            chRecord.getChWhoResp()),
                    getEmailSuccessfulMessage(templateDescription, "Complaint Handling", chRecord.getChnumber(),
                            chRecord.getChWhoResp()), emailOptions);
            return allFit && allFitCc;
        } else {
            return true;
        }
    }

    private void populateTemplateFieldsForNC(GNotificationTemplate template, Nonconform ncRecord, String comments,
                                             TEmailOptions emailOptions, String whoRespFormatted, List<String> taskCodeList, String approvalGrps) {
        if (template != null) {
            template.setContentText(
                    populateFieldsForNC(template.getContentText(), ncRecord, false, comments, emailOptions,
                            whoRespFormatted, taskCodeList, approvalGrps));
            template.setSubject(populateFieldsForNC(template.getSubject(), ncRecord, true, comments, emailOptions,
                    whoRespFormatted, taskCodeList, approvalGrps));
            // to handle default notifications
            if ("SMTP_USERNAME".equals(template.getFromEmail())) {
                template.setFromEmail(emailOptions.smtpUserName);
            }
        }
    }

    private String populateFieldsForNC(String text, Nonconform ncRecord, boolean forSubject, String comments,
                                       TEmailOptions emailOptions, String whoRespFormatted, List<String> taskCodeList, String approvalGrps) {
        if(!isNullorEmpty(approvalGrps)) {
            text = "This email is sent because you are a recipient of approval group: " + approvalGrps + text;
        }
        // Bug 2688227: NC reassignment emails must always contain a clickable record link in
        // the body. The link must NEVER be added to the subject — email clients render subjects
        // as plain text, so any injected HTML appears as visible tags. Guarded with !forSubject
        // so injection only runs for the body. URL format matches production (dot-state-name);
        // the routing fix lives in transfer.component.ts which now accepts both dot-state-name
        // and slash-path forms.
        if (!forSubject) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.nonconformance" +
                 ".ncidentification&ncsn=<ncsn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", sanitizeRecordLink(emailOptions.smtpHttpEmailOverrideServer));
                recordLink = recordLink.replace("<ncsn>", String.valueOf(ncRecord.getNcsn()));
                recordLink = recordLink.replace("<businessUnit>", ncRecord.getBusinessUnit());
                if (text.contains(generateKeyForFields("Record Link"))) {
                    text = populateRecordLink(text, recordLink);
                } else {
                    text = text + "<br/><br/><a href=\"" + recordLink + "\">" + recordLink + "</a>";
                }
            } else if (text.contains(generateKeyForFields("Record Link"))) {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        } else if (text.contains(generateKeyForFields(true, "Record Link"))) {
            // Strip any <Record Link> token an admin accidentally placed in the subject.
            text = text.replace(generateKeyForFields(true, "Record Link"), "");
        }
        text = text.replace(generateKeyForFields(forSubject, "NC Number"), ncRecord.getNcnumber());
        text = text.replace(generateKeyForFields(forSubject, "NC Type"), ncRecord.getNcType());
        text = text.replace(generateKeyForFields(forSubject, "NC Status"), ncRecord.getNcStatus());
        text = text.replace(generateKeyForFields(forSubject, "Date Created"),
                sanitizeString(getDateString(ncRecord.getNcDateCreat())));
        text = text.replace(generateKeyForFields(forSubject, "Supplier Number"), sanitizeString(ncRecord.getNcSupplier()));
        String supplierName = "";
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(ncRecord.getBusinessUnit());
        GVendor vendor = supplierDAO.getSupplier(ncRecord.getNcSupplier(), ncRecord.getBusinessUnit(),
                businessUnit.getParentBu());
        if (vendor != null) {
            supplierName = vendor.getVName();
        }
        text = text.replace(generateKeyForFields(forSubject, "Supplier Name"), sanitizeString(supplierName));
        text = text.replace(generateKeyForFields(forSubject, "Part Number"), sanitizeString(ncRecord.getNcPn()));
        text = text.replace(generateKeyForFields(forSubject, "Work Order"), sanitizeString(ncRecord.getWorkOrder()));
        text = text.replace(generateKeyForFields(forSubject, "Receiver Number"), sanitizeString(ncRecord.getNcRecNum()));
        text = text.replace(generateKeyForFields(forSubject, "PO Number"), sanitizeString(ncRecord.getNcPo()));
        text = text.replace(generateKeyForFields(forSubject, "Project"), sanitizeString(ncRecord.getNcProject()));
        if (taskCodeList != null && taskCodeList.size() > 0) {
            text = text.replace(generateKeyForFields(forSubject, "Task Code"), sanitizeString(String.join(",", taskCodeList)));
        } else {
            // Bug 2688227: reassignment emails pass no task-code list, so clear the placeholder
            // instead of leaving a literal "<Task Code>" in the body.
            text = text.replace(generateKeyForFields(forSubject, "Task Code"), "");
        }
        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("NC_QTY_NC"), "" + ncRecord.getNcQtyNc());
            text = text.replace(generateKeyForFields("NONCONFORM.NC_WHO_RESP"),
                    sanitizeString(ncRecord.getNcWhoResp()));
            text = text.replace(generateKeyForFields("NC_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL"),
                    StringUtils.isNotEmpty(whoRespFormatted) ? whoRespFormatted : getLoginIdDetailsString(
                            ncRecord.getNcWhoResp()));
            // convert UTC time to local time for user
            Date dateModified = ncRecord.getDateModified();
            dateModified = dateUtils.convertTimeZone(dateModified, "UTC", businessUnitDAO.getBuTimeZone(businessUnit));
            text = text.replace(generateKeyForFields("NONCONFORM.DATE_MODIFIED"), getDateString(dateModified));
            text = text.replace(generateKeyForFields("NONCONFORM.BUSINESS_UNIT"), ncRecord.getBusinessUnit());
            text = text.replace(generateKeyForFields("NONCONFORM.NC_SUMMARY"), sanitizeString(ncRecord.getNcSummary()));
            text = text.replace(generateKeyForFields("NONCONFORM.WHO_MODIFIED"),
                    sanitizeString(ncRecord.getWhoModified()));
            text = text.replace(generateKeyForFields("WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL"),
                    getLoginIdDetailsString(ncRecord.getWhoModified()));
            text = text.replace(generateKeyForFields("NONCONFORM.NC_LOT_QTY"), ""+(ncRecord.getNcLotQty()));
            text = text.replace(generateKeyForFields("NONCONFORM.NC_QTY_INSP"), ""+(ncRecord.getNcQtyInsp()));
            text = text.replace(generateKeyForFields("NONCONFORM.NC_DRAW_NUM"), sanitizeString(ncRecord.getNcDrawNum()));
            text = text.replace(generateKeyForFields("NONCONFORM.NC_DRAW_REV"), sanitizeString(ncRecord.getNcDrawRev()));
            text = text.replace(generateKeyForFields("NONCONFORM.NC_FACTORY_CODE"), sanitizeString(ncRecord.getNcFactoryCode()));
            text = text.replace(generateKeyForFields("NONCONFORM.NC_TOOL_NUM"), sanitizeString(ncRecord.getNcToolNum()));
            text = text.replace(generateKeyForFields("NONCONFORM.FRACAS_IDENTIFIER"), sanitizeString(ncRecord.getFracasIdentifier()));
            text = text.replace(generateKeyForFields("NONCONFORM.CUSTOMER_NCNUMBER"), sanitizeString(ncRecord.getCustomerNcnumber()));
            text = text.replace(generateKeyForFields("NONCONFORM.WORK_CENTER"), sanitizeString(ncRecord.getWorkCenter()));
            text = text.replace(generateKeyForFields("NONCONFORM.CUSTOMER_NUMBER"), sanitizeString(ncRecord.getCustomerNumber()));
            // Bug 2688227: show the reassignment comment in the body. If the template has the
            // <WITH_COMMENTS> placeholder, substitute it; otherwise append the comment so it is
            // never silently dropped when the template omits the placeholder (parallels the
            // always-append record link). Nothing is appended when there is no comment.
            String ncCommentText = isNullorEmpty(comments) ? "without comment" : "with comment: " + comments;
            if (text.contains(generateKeyForFields("WITH_COMMENTS"))) {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), ncCommentText);
            } else if (!isNullorEmpty(comments)) {
                text = text + "<br/><br/>Comment: " + comments;
            }
        }
        return text;
    }

    private String getLoginIdDetailsString(String loginId) {
        AcIds acId = businessUnitDAO.getAcIds(loginId);
        String detailsString = "";
        if (acId != null) {
            if (acId.getFirstname() != null && !acId.getFirstname().isEmpty()) {
                detailsString = acId.getFirstname();
            }
            if (acId.getLastname() != null && !acId.getLastname().isEmpty()) {
                if (!detailsString.isEmpty()) {
                    detailsString = detailsString + " ";
                }
                detailsString += acId.getLastname();
            }
            if (acId.getEmail() != null && !acId.getEmail().isEmpty()) {
                if (!detailsString.isEmpty()) {
                    detailsString = detailsString + " - ";
                }
                detailsString += acId.getEmail();
            }
        }
        return detailsString;
    }

    private String generateKeyForFields(String field) {
        return generateKeyForFields(false, field);
    }

    static public String generateKeyForFields(boolean forSubject, String field) {
        String prefix = forSubject ? "<" : "&lt;";
        String suffix = forSubject ? ">" : "&gt;";
        return prefix + field + suffix; // <field>
    }

    private String getDateString(Date date) {
        if (date != null) {
            SimpleDateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
            String formattedDate = dateFormat.format(date);
            return formattedDate;
        }
        return "";
    }

    private String getDateStringWithoutTime(Date date) {
        if (date != null) {
            SimpleDateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");
            String formattedDate = dateFormat.format(date);
            return formattedDate;
        }
        return "";
    }

    public String sanitizeString(String str) {
        return str == null ? "" : str;
    }

    private String sanitizeRecordLink(String url) {
        if(isNullorEmpty(url)) {
            return "";
        }
        StringBuilder urlSb = new StringBuilder();

        //Append everything which is before TipQAWeb
        if(url.contains("TipQAWeb")) {
            urlSb.append(url, 0, url.indexOf("TipQAWeb"));
        } else {
            urlSb.append(url);
        }

        //if last character is not / then append /
        if(urlSb.charAt(urlSb.length()-1) != '/') {
            urlSb.append("/");
        }

        urlSb.append("TipQAWeb/views/home.html");

        return urlSb.toString();
    }

    public boolean writeEmailRecordForCa(Correct caRecord, String templateDescription, String comments,
                                         boolean escalation, String toId, String ccLoginId, boolean taskAssignee, String taskAssignedTo, boolean isProcessing, boolean doNotCcAssignee, boolean forApprovalRow) throws  Exception{
        return writeEmailRecordForCa(caRecord, templateDescription,  comments, escalation, toId, ccLoginId, taskAssignee, taskAssignedTo, isProcessing,  null, doNotCcAssignee, forApprovalRow);
    }

    @Transactional
    public boolean writeEmailRecordForTm(TmNotificationTemplateFieldsDTO tmNotificationTemplateFieldsDTO, String templateDescription,
                                         List<String> toIds, String subject, boolean escalation) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForTm(session, tmNotificationTemplateFieldsDTO, templateDescription, toIds, subject, escalation);

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    @Transactional
    public boolean writeEmailRecordForCa(Correct caRecord, String templateDescription, String comments,
                                         boolean escalation, String toId, String ccLoginId, boolean taskAssignee, String taskAssignedTo,
                                         boolean isProcessing, CaTaskPlan caTaskPlan, boolean doNotCcAssignee, boolean forApprovalRow) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForCa(session, caRecord, templateDescription, comments, escalation, toId, ccLoginId, taskAssignee, taskAssignedTo, isProcessing, caTaskPlan, doNotCcAssignee, forApprovalRow);

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    @Transactional
    public boolean writeEmailRecordForDm(DmDocument dmRecord, String templateDescription, String comments,
                                         boolean escalation, String toId, String ccLoginId, boolean forApprovalRow,
                                         Set<String> notifiedLogins) {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            res = writeEmailRecordForDm(session, dmRecord, templateDescription, comments, escalation, toId, ccLoginId,
                    forApprovalRow, notifiedLogins);
            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    public boolean writeEmailRecordForDm(Session session, DmDocument dmRecord, String templateDescription,
                                         String comments, boolean escalation, String toId, String ccLoginId,
                                         boolean forApprovalRow, Set<String> notifiedLogins) throws Exception {
        if (dmRecord == null) {
            return false;
        }
        if (notifiedLogins == null) {
            notifiedLogins = new HashSet<>();
        }
        if (isNullorEmpty(templateDescription)) {
            templateDescription = escalation ? "Default DM Escalation Template" : "Default DM Notification Template";
        }

        GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                templateDescription, "DM", List.of(dmRecord.getBusinessUnit()));
        GNotificationTemplate notificationTemplate = new GNotificationTemplate();
        if (notificationTemplateDb != null) {
            BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
        } else {
            notificationTemplate.setBusinessUnit(dmRecord.getBusinessUnit());
            notificationTemplate.setContent("");
            notificationTemplate.setContentText("");
            notificationTemplate.setFromEmail("SMTP_USERNAME");
            notificationTemplate.setModuleType("DM");
            notificationTemplate.setSubject(escalation ? "DM Escalation" : "DM Notification");
            notificationTemplate.setDescription("Template Not Found");
        }

        Map<String, String> emailByLogin = new HashMap<>();
        Map<String, String> nameByLogin = new HashMap<>();
        Set<String> primaryLogins = new HashSet<>();
        Set<String> ccLogins = new HashSet<>();

        if (StringHelper.isNullorEmpty(toId)) {
            toId = dmRecord.getWhoResp();
        }
        String rtype = "U";
        if (TipUtils.isApprovalGroup(toId)) {
            approvalGroupLogins(session, toId, dmRecord.getBusinessUnit(), primaryLogins, ccLogins, emailByLogin,
                    nameByLogin, 0, false, MODULE_NAME.DM, false, forApprovalRow);
            rtype = "G";
        } else {
            AcIds acIds = businessUnitDAO.getAcIds(session, toId);
            if (acIds != null && "T".equals(acIds.getReceiveDmEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                primaryLogins.add(toId);
                emailByLogin.put(toId, acIds.getEmail());
                String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                nameByLogin.put(toId, fullName);

                if (escalation && !updateCCForEscalation(session, ccLogins, dmRecord.getWhoResp(), toId,
                        dmRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.DM)) {
                    return true;
                }
            }
        }

        if (StringUtils.isNotEmpty(ccLoginId)) {
            if (TipUtils.isApprovalGroup(ccLoginId)) {
                approvalGroupLogins(session, ccLoginId, dmRecord.getBusinessUnit(), primaryLogins, ccLogins,
                        emailByLogin, nameByLogin, 0, true, MODULE_NAME.DM);
            } else {
                AcIds acIds = businessUnitDAO.getAcIds(session, ccLoginId);
                if (acIds != null && "T".equals(acIds.getReceiveDmEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                    ccLogins.add(ccLoginId);
                    emailByLogin.put(ccLoginId, acIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                    nameByLogin.put(ccLoginId, fullName);
                }
            }
        }

        ccLogins.removeAll(primaryLogins);

        String userLogin = "";
        try {
            userLogin = userInfo.getLoginId();
        } catch (Exception e) {
            // will arrive here if coming from cron job, as there is no userInfo object
        }
        primaryLogins.remove(userLogin);
        primaryLogins.removeAll(notifiedLogins);
        ccLogins.remove(userLogin);
        ccLogins.removeAll(notifiedLogins);

        if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
            primaryLogins.add(userLogin);
        }

        notifiedLogins.addAll(primaryLogins);
        notifiedLogins.addAll(ccLogins);

        return sendDmEmail(session, notificationTemplate, templateDescription, escalation, dmRecord,
                this.getEmailOptions(session, dmRecord.getBusinessUnit()), rtype, comments, primaryLogins, ccLogins, emailByLogin);
    }

    boolean sendDmEmail(Session session, GNotificationTemplate notificationTemplate, String templateDescription,
                        boolean escalation, DmDocument dmRecord, TEmailOptions emailOptions, String rtype,
                        String comments, Set<String> primaryLogins, Set<String> ccLogins,
                        Map<String, String> emailByLogin) throws ExecutionException, InterruptedException {

        if (primaryLogins.isEmpty()) {
            return true;
        }
        populateTemplateFieldsForDM(notificationTemplate, dmRecord, comments, emailOptions);

        //removing inactive logins from primary logins
        processInactiveLoginsForShowingLog("DM", primaryLogins, true, escalation,
                dmRecord.getBusinessUnit(), dmRecord.getWhoResp(), rtype, notificationTemplate, emailByLogin);
        if (primaryLogins.isEmpty()) {
            return true;
        }

        //removing inactive logins from cc logins
        processInactiveLoginsForShowingLog("DM", ccLogins, false, escalation,
                dmRecord.getBusinessUnit(), dmRecord.getWhoResp(), rtype, notificationTemplate, emailByLogin);

        String sep = System.lineSeparator();
        String primlog = StringHelper.getConcatenatedString(new ArrayList<>(primaryLogins), sep);
        if (primlog.length() > 200) {
            primlog = primlog.substring(0, 197) + "...";
        }
        String cclog = StringHelper.getConcatenatedString(new ArrayList<>(ccLogins), sep);
        if (cclog.length() > 1000) {
            cclog = cclog.substring(0, 997) + "...";
        }

        List<String> toEmails = primaryLogins.stream().map(emailByLogin::get).toList();
        List<String> ccEmails = ccLogins.stream().map(emailByLogin::get).toList();
        final int limit = 255;
        StringBuilder sb1 = new StringBuilder(limit);
        StringBuilder sb2 = new StringBuilder(limit);
        boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

        String toEmails1 = sb1.toString();
        String toEmails2 = sb2.toString();

        sb1.setLength(0);
        sb2.setLength(0);
        boolean allFitCc = buildEmailStrings(ccEmails, sb1, sb2, limit);

        String ccEmails1 = sb1.toString();
        String ccEmails2 = sb2.toString();

        Date today = dateUtils.getCurrentUTCDate();

        GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, dmRecord.getWhoResp(), rtype, primlog,
                cclog, toEmails1, toEmails2, ccEmails1, ccEmails2, today, escalation);

        sendEmailAndInsertLogEmail(session, emailMsg, today,
                getEmailErrorTextHeader(templateDescription, "Document Management",
                        String.valueOf(dmRecord.getDmsn()), dmRecord.getWhoResp()),
                getEmailSuccessfulMessage(templateDescription, "Document Management",
                        String.valueOf(dmRecord.getDmsn()), dmRecord.getWhoResp()),
                emailOptions);

        return allFit && allFitCc;
    }

    @Transactional
    public boolean sendDmSubscriptionEmailsWhileProcessing(DmDocument dmRecord, String comments, Set<String> notifiedLogins) throws Exception {
        if (notifiedLogins == null) {
            notifiedLogins = new HashSet<>();
        }
        Session session = sessionFactory.getCurrentSession();
        String templateDescription = "Default DM Notification Template";
        GNotificationTemplate subscriberNotificationTemplate = new GNotificationTemplate();
        GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                templateDescription, "DM", List.of(dmRecord.getBusinessUnit()));
        if (notificationTemplateDb != null) {
            BeanUtils.copyProperties(notificationTemplateDb, subscriberNotificationTemplate);
        } else {
            subscriberNotificationTemplate.setBusinessUnit(dmRecord.getBusinessUnit());
            subscriberNotificationTemplate.setContent("");
            subscriberNotificationTemplate.setContentText("");
            subscriberNotificationTemplate.setFromEmail("SMTP_USERNAME");
            subscriberNotificationTemplate.setModuleType("DM");
            subscriberNotificationTemplate.setSubject("DM Notification");
            subscriberNotificationTemplate.setDescription("Template Not Found");
        }
        subscriberNotificationTemplate.setContentText(subscriberNotificationTemplate.getContentText() +
                "<br><br>Note: You are receiving this message as part of the subscription.");
        Set<String> subscriberLogins = new HashSet<>();
        Map<String, String> subscriberEmailByLogin = new HashMap<>();
        getDmSubscriptions(session, dmRecord.getDmsn(), dmRecord.getBusinessUnit(), subscriberLogins, subscriberEmailByLogin);
        subscriberLogins.removeAll(notifiedLogins);
        subscriberLogins.remove(userInfo.getLoginId());
        notifiedLogins.addAll(subscriberLogins);
        return sendDmEmail(session, subscriberNotificationTemplate, templateDescription, false, dmRecord,
                this.getEmailOptions(session, dmRecord.getBusinessUnit()), "U", comments, subscriberLogins,
                new HashSet<>(), subscriberEmailByLogin);
    }

    private void getDmSubscriptions(Session session, long dmsn, String bu, Set<String> subLogins, Map<String, String> emailByLogin) {
        List<DmSubscriptionDTO> subscriptions = dmDocumentDAO.getDmSubscriptionList(dmsn, bu, session);
        for (DmSubscriptionDTO dto : subscriptions) {
            subLogins.add(dto.getLoginId());
            emailByLogin.put(dto.getLoginId(), dto.getEmail());
        }
    }

    public boolean writeEmailRecordForTm(Session session, TmNotificationTemplateFieldsDTO templateFieldsDTO, String templateDescription, List<String> toIds, String subject, boolean escalation) throws Exception {
        boolean result = false;
        if (templateFieldsDTO != null) {
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, templateFieldsDTO.getBusinessUnit(), "CRONS", "EMAIL",
                    "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            notificationTemplate.setBusinessUnit(templateFieldsDTO.getBusinessUnit());
            notificationTemplate.setContent("");
            notificationTemplate.setContentText(templateDescription);
            notificationTemplate.setFromEmail("SMTP_USERNAME");
            notificationTemplate.setModuleType("TM");
            notificationTemplate.setSubject(subject);

            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();
            String rtype = "U";
            for(String toId : toIds) {
                primaryLogins.add(toId);
                List<TmPersonnel> personnels = trainingManagementDAO.getTmPersonnelByPersonnelId(toId);
                if(personnels != null && personnels.size() > 0) {
                    emailByLogin.put(toId, personnels.get(0).getEmail());
                    String fullName = StringHelper.getConcatenatedString(personnels.get(0).getFirstname(), personnels.get(0).getLastname());
                    nameByLogin.put(toId, fullName);
                    if (escalation && !updateCCForEscalationForTm(session, ccLogins, personnels.get(0).getPersonnelId(), toId,
                            templateFieldsDTO.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.TM)) {
                        return true;
                    }
                }
            }

            ccLogins.removeAll(primaryLogins);

            result = sendTmEmail(notificationTemplate, templateDescription, escalation, templateFieldsDTO, emailOptions, rtype, primaryLogins, ccLogins, emailByLogin);
        }
        session.flush();
        return result;
    }

    public boolean writeEmailRecordForCa(Session session, Correct caRecord, String templateDescription,
                                         String comments, boolean escalation, String toId,
                                         String ccLoginId, boolean taskAssignee, String taskAssignedTo, boolean isProcessing,
                                         CaTaskPlan  caTaskPlan, boolean doNotCcAssignee, boolean forApprovalRow) throws Exception {
        boolean result = false;
        if (caRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default CA Escalation Template" : "Default CA Notification Template";
            }
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, caRecord.getBusinessUnit(), "CRONS", "EMAIL",
                    "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }

            //first we need to try to get the notification template from the current business unit
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(caRecord.getBusinessUnit());

            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "CA", businessUnitList);
            //if we didn't find the template in the current business unit, include the parent business unit in the search
            if (isNull(notificationTemplateDb)) {
                businessUnitList = businessUnitService.getBusinessUnitList(caRecord.getBusinessUnit());
                notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                        templateDescription, "CA", businessUnitList);
            }

            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
                //we are using the template business unit to determine where to write the email cron log
                //as we want the log to be in the business unit we are running in and the template may be
                //from a parent business unit, we need to set the business unit back to the current business unit
                notificationTemplate.setBusinessUnit(caRecord.getBusinessUnit());
            } else {
                notificationTemplate.setBusinessUnit(caRecord.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("CA");
                notificationTemplate.setSubject(escalation ? "CA Escalation" : "CA Notification");
                notificationTemplate.setDescription("Template Not Found");
            }

            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            if (StringUtils.isEmpty(toId)) {
                toId = caRecord.getCaWhoResp();
            }
            String rtype = "U";
            if (TipUtils.isApprovalGroup(toId)) {
                approvalGroupLogins(session, toId, caRecord.getBusinessUnit(), primaryLogins, ccLogins, emailByLogin,
                        nameByLogin, 0, false, MODULE_NAME.CA, forApprovalRow);
                rtype = "G";
            } else {
                AcIds acIds = businessUnitDAO.getAcIds(session, toId);
                if (acIds != null && "T".equals(acIds.getReceiveCaEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                    primaryLogins.add(toId);
                    emailByLogin.put(toId, acIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                    nameByLogin.put(toId, fullName);

                    if (escalation && !updateCCForEscalation(session, ccLogins, !taskAssignee ? caRecord.getCaWhoResp() : taskAssignedTo, toId,
                            caRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.CA)) {
                        return true;
                    }
                }
            }

            if (!toId.equals(caRecord.getCaWhoResp()) && !escalation && !taskAssignee && !doNotCcAssignee) {
                toId = caRecord.getCaWhoResp();
                if (TipUtils.isApprovalGroup(toId)) {
                    approvalGroupLogins(session, toId, caRecord.getBusinessUnit(), primaryLogins, ccLogins,
                            emailByLogin, nameByLogin, 0, false, MODULE_NAME.CA);
                    rtype = "G";
                } else {
                    AcIds acIds = businessUnitDAO.getAcIds(session, toId);
                    if (acIds != null && "T".equals(acIds.getReceiveCaEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                        primaryLogins.add(toId);
                        emailByLogin.put(toId, acIds.getEmail());
                        String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                        nameByLogin.put(toId, fullName);
                    }
                }
            }

            if (StringUtils.isNotEmpty(ccLoginId)) {
                if (TipUtils.isApprovalGroup(ccLoginId)) {
                    approvalGroupLogins(session, ccLoginId, caRecord.getBusinessUnit(), primaryLogins, ccLogins,
                            emailByLogin, nameByLogin, 0, true, MODULE_NAME.CA);
                } else {
                    AcIds acIds = businessUnitDAO.getAcIds(session, ccLoginId);
                    if (acIds != null && "T".equals(acIds.getReceiveCaEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                        ccLogins.add(ccLoginId);
                        emailByLogin.put(ccLoginId, acIds.getEmail());
                        String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                        nameByLogin.put(ccLoginId, fullName);
                    }
                }
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }
            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

//            if (primaryLogins.isEmpty() && !ccLogins.isEmpty()) {
//                primaryLogins.addAll(ccLogins);
//                ccLogins.removeAll(ccLogins);
//            }

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            String sep = System.lineSeparator();

            if(taskAssignee) {
                notificationTemplate.setContentText(
                        notificationTemplate.getContentText() + sep + sep + "<b style='color: red;'>Note: You are receiving this " +
                                "email because one or more tasks have been assigned to you. Please review the document for further details.<b>");
            }

            result = sendCaEmail(notificationTemplate, templateDescription, escalation, caRecord, emailOptions, rtype,
                    comments, primaryLogins, ccLogins, emailByLogin, nameByLogin, caTaskPlan);

            if (!escalation && isProcessing) {
                GNotificationTemplate subscriberNotificationTemplate = new GNotificationTemplate();
                if (notificationTemplateDb != null) {
                    BeanUtils.copyProperties(notificationTemplateDb, subscriberNotificationTemplate);
                } else {
                    subscriberNotificationTemplate.setBusinessUnit(caRecord.getBusinessUnit());
                    subscriberNotificationTemplate.setContent("");
                    subscriberNotificationTemplate.setContentText("");
                    subscriberNotificationTemplate.setFromEmail("SMTP_USERNAME");
                    subscriberNotificationTemplate.setModuleType("CA");
                    subscriberNotificationTemplate.setSubject(escalation ? "CA Escalation" : "CA Notification");
                    subscriberNotificationTemplate.setDescription("Template Not Found");
                }

                subscriberNotificationTemplate.setContentText(
                        subscriberNotificationTemplate.getContentText() + sep + sep + "Note: You are receiving this " +
                         "message as part of the subscription.");
                Set<String> subscriberLogins = new HashSet<>();
                Map<String, String> subscriberEmailByLogin = new HashMap<>();
                Map<String, String> subscriberNameByLogin = new HashMap<>();
                getCaSubscriptions(caRecord.getCasn(), caRecord.getBusinessUnit(), subscriberLogins,
                        subscriberEmailByLogin, subscriberNameByLogin);
                subscriberLogins.removeAll(primaryLogins);
                subscriberLogins.remove(userLogin);
                result &= sendCaEmail(subscriberNotificationTemplate, templateDescription, escalation, caRecord,
                        emailOptions, rtype, comments, subscriberLogins, new HashSet<>(), subscriberEmailByLogin,
                        subscriberNameByLogin);
            }
        }
        session.flush();
        return result;
    }

    private boolean sendCaEmail(GNotificationTemplate notificationTemplate, String templateDescription,
                                boolean escalation, Correct caRecord, TEmailOptions emailOptions, String rtype,
                                String comments, Set<String> primaryLogins, Set<String> ccLogins,
                                Map<String, String> emailByLogin, Map<String, String> nameByLogin) throws SQLException {

        return sendCaEmail(notificationTemplate, templateDescription, escalation, caRecord, emailOptions, rtype,
                 comments, primaryLogins, ccLogins, emailByLogin, nameByLogin, null);


    }

    private boolean sendTmEmail(GNotificationTemplate notificationTemplate, String templateDescription,
                                boolean escalation, TmNotificationTemplateFieldsDTO templateFieldsDTO, TEmailOptions emailOptions, String rtype,
                                Set<String> primaryLogins, Set<String> ccLogins,
                                Map<String, String> emailByLogin) throws SQLException {
        if (!primaryLogins.isEmpty()) {
            String sep = System.lineSeparator();
            populateTemplateFieldsForTm(notificationTemplate, templateFieldsDTO, emailOptions);

            //removing inactive logins from primary logins
            processInactivePersonnelForShowingLog("TM", primaryLogins, true, escalation, templateFieldsDTO.getBusinessUnit(), templateFieldsDTO.getPersonnelId(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactivePersonnelForShowingLog("TM", ccLogins, false, escalation, templateFieldsDTO.getBusinessUnit(), templateFieldsDTO.getPersonnelId(), rtype, notificationTemplate, emailByLogin);

            String primlog = StringHelper.getConcatenatedString(new ArrayList<String>(primaryLogins), sep);
            if (primlog.length() > 200) {
                primlog = primlog.substring(0, 197) + "...";
            }
            String cclog = StringHelper.getConcatenatedString(new ArrayList<String>(ccLogins), sep);
            if (cclog.length() > 1000) {
                cclog = cclog.substring(0, 997) + "...";
            }

            List<String> toEmails = primaryLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
            List<String> ccEmails = ccLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
            final int limit = 255;
            StringBuilder sb1 = new StringBuilder(limit);
            StringBuilder sb2 = new StringBuilder(limit);
            boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

            String toEmails1 = sb1.toString();
            String toEmails2 = sb2.toString();

            sb1.setLength(0);
            sb2.setLength(0);
            boolean allFitCc = buildEmailStrings(ccEmails, sb1, sb2, limit);

            String ccEmails1 = sb1.toString();
            String ccEmails2 = sb2.toString();

            Date today = dateUtils.getCurrentUTCDate();
            // Since recipient cannot be blank or null, we are setting personnel id as recipient
            String recipientCode = isNullorEmpty(templateFieldsDTO.getPersonnelId()) ? primlog: templateFieldsDTO.getPersonnelId();
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, recipientCode, rtype, primlog,
                    cclog, toEmails1, toEmails2, ccEmails1, ccEmails2, today, escalation);

            sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Training Management", escalation ? templateFieldsDTO.getSkillLevel() != null ? templateFieldsDTO.getSkillLevel()
                            : "" : String.valueOf(templateFieldsDTO.getTrainingClassSn()),
                            templateFieldsDTO.getPersonnelId()),
                    getEmailSuccessfulMessage(templateDescription, "Training Management", escalation ? templateFieldsDTO.getSkillLevel() != null ? templateFieldsDTO.getSkillLevel()
                                    : "" : String.valueOf(templateFieldsDTO.getTrainingClassSn()),
                            templateFieldsDTO.getPersonnelId()), emailOptions);

            return allFit && allFitCc;
        } else {
            return true;
        }
    }

    private boolean sendCaEmail(GNotificationTemplate notificationTemplate, String templateDescription,
                                boolean escalation, Correct caRecord, TEmailOptions emailOptions, String rtype,
                                String comments, Set<String> primaryLogins, Set<String> ccLogins,
                                Map<String, String> emailByLogin, Map<String, String> nameByLogin, CaTaskPlan caTaskPlan) throws SQLException {
        logger.debug(nameByLogin);
        if (!primaryLogins.isEmpty()) {
            //Format assigned to
            String formattedWhoResp = "";
            Set<String> assignedToLogin = new HashSet<>();
            Map<String, String> assignedToEmailByLogin = new HashMap<>();
            Map<String, String> assignedNameByLogin = new HashMap<>();
            if(TipUtils.isApprovalGroup(caRecord.getCaWhoResp())) {
                approvalGroupLogins(null, caRecord.getCaWhoResp(), caRecord.getBusinessUnit(), assignedToLogin, new HashSet<>(), assignedToEmailByLogin, assignedNameByLogin, 0, false, MODULE_NAME.CA);
            } else {
                AcIds acIds = businessUnitDAO.getAcIds(caRecord.getCaWhoResp());
                if (acIds != null && StringUtils.isNotEmpty(acIds.getEmail())) {
                    assignedToLogin.add(caRecord.getCaWhoResp());
                    assignedToEmailByLogin.put(caRecord.getCaWhoResp(), acIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                    assignedNameByLogin.put(caRecord.getCaWhoResp(), fullName);
                }
            }
            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
            //Format assigned to ends

            populateTemplateFieldsForCA(notificationTemplate, caRecord, comments, emailOptions, formattedWhoResp, caTaskPlan);

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("CA", primaryLogins, true, escalation, caRecord.getBusinessUnit(), caRecord.getCaWhoResp(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("CA", ccLogins, false, escalation, caRecord.getBusinessUnit(), caRecord.getCaWhoResp(), rtype, notificationTemplate, emailByLogin);

            String sep = System.lineSeparator();
            String primlog = StringHelper.getConcatenatedString(new ArrayList<String>(primaryLogins), sep);
            if (primlog.length() > 200) {
                primlog = primlog.substring(0, 197) + "...";
            }
            String cclog = StringHelper.getConcatenatedString(new ArrayList<String>(ccLogins), sep);
            if (cclog.length() > 1000) {
                cclog = cclog.substring(0, 997) + "...";
            }

            List<String> toEmails = primaryLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
            List<String> ccEmails = ccLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
            final int limit = 255;
            StringBuilder sb1 = new StringBuilder(limit);
            StringBuilder sb2 = new StringBuilder(limit);
            boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

            String toEmails1 = sb1.toString();
            String toEmails2 = sb2.toString();

            sb1.setLength(0);
            sb2.setLength(0);
            boolean allFitCc = buildEmailStrings(ccEmails, sb1, sb2, limit);

            String ccEmails1 = sb1.toString();
            String ccEmails2 = sb2.toString();

            Date today = dateUtils.getCurrentUTCDate();

            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, caRecord.getCaWhoResp(), rtype, primlog,
                    cclog, toEmails1, toEmails2, ccEmails1, ccEmails2, today, escalation);

            sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Corrective Action", caRecord.getCanumber(),
                            caRecord.getCaWhoResp()),
                    getEmailSuccessfulMessage(templateDescription, "Corrective Action", caRecord.getCanumber(),
                            caRecord.getCaWhoResp()), emailOptions);

            return allFit && allFitCc;
        } else {
            return true;
        }
    }

    // 39586: the email should address the email message with the assignee in the to block and the lower levels in
    // the escalation chain
    public boolean updateCCForEscalation(Session session, Set<String> ccLogins, String currentLogin,
                                      String uptoLogin, String businessUnit, Map<String, String> emailByLogin,
                                      Map<String, String> nameByLogin, Boolean sendCC, long level, MODULE_NAME moduleName) throws Exception {
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        long escLevelLimit = !isNull(gBusinessUnit.getEscLevelLimit()) ? gBusinessUnit.getEscLevelLimit() : 0L;
        AcIds acIds;
        if (currentLogin == null ? uptoLogin == null : currentLogin.equals(uptoLogin)) {
            if (escLevelLimit > 0 && level == escLevelLimit) {
                if (!TipUtils.isApprovalGroup(gBusinessUnit.getEscLimitExcContact())) {
                    if (session != null) {
                        acIds = businessUnitDAO.getAcIds(session, gBusinessUnit.getEscLimitExcContact());
                    } else {
                        acIds = businessUnitDAO.getAcIds(gBusinessUnit.getEscLimitExcContact());
                    }
                    emailByLogin.put(gBusinessUnit.getEscLimitExcContact(), acIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                    nameByLogin.put(gBusinessUnit.getEscLimitExcContact(), fullName);
                    ccLogins.add(gBusinessUnit.getEscLimitExcContact());
                } else {
                    approvalGroupLogins(session, gBusinessUnit.getEscLimitExcContact(), businessUnit,
                            new HashSet<String>(), ccLogins, emailByLogin, nameByLogin, 0, true, moduleName);
                }
                return true;
            } else {
                return (escLevelLimit < 1 || level < escLevelLimit);
            }
        }
        if(sendCC == null) {
            AgentInfoDTO agentInfoEscalation = interfaceDAO.getAgentInfo(session, businessUnit, "CRONS", "ESCALATION", "CRONS");
            TEscalationOptions escalationOptions = new TEscalationOptions();
            if (agentInfoEscalation != null && agentInfoEscalation.getAgentOptions() != null && agentInfoEscalation.getAgentOptions().tEscalationOptions != null) {
                escalationOptions = agentInfoEscalation.getAgentOptions().tEscalationOptions;
            }
            if(agentInfoEscalation != null && "false".equals(escalationOptions.sendCC)){
                sendCC = false;
            } else {
                sendCC = true;
            }
        }

        if(!sendCC){
            return (escLevelLimit < 1 || level < escLevelLimit);
        }
		ccLogins.add(currentLogin);
        if (session != null) {
            acIds = businessUnitDAO.getAcIds(session, currentLogin);
        } else {
            acIds = businessUnitDAO.getAcIds(currentLogin);
        }
        if (acIds != null && StringUtils.isNotEmpty(acIds.getEmail())) {
            emailByLogin.put(currentLogin, acIds.getEmail());
            String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
            nameByLogin.put(currentLogin, fullName);
        }
        AcIdsBum acIdsBum;
        if (session != null) {
            acIdsBum = businessUnitDAO.getAcIdsBum(session, currentLogin, businessUnit);
        } else {
            acIdsBum = businessUnitDAO.getAcIdsBum(currentLogin, businessUnit);
        }
        if (acIdsBum != null && !isNullorEmpty(acIdsBum.getSupervisor()) && !((escLevelLimit > 0) && level == escLevelLimit)) {
            return updateCCForEscalation(session, ccLogins, acIdsBum.getSupervisor(), uptoLogin, businessUnit, emailByLogin,
                    nameByLogin, sendCC, level + 1, moduleName);
        } else {
            if(escLevelLimit > 0 && level == escLevelLimit) {
                if (!TipUtils.isApprovalGroup(gBusinessUnit.getEscLimitExcContact())) {
                    if (session != null) {
                        acIds = businessUnitDAO.getAcIds(session, gBusinessUnit.getEscLimitExcContact());
                    } else {
                        acIds = businessUnitDAO.getAcIds(gBusinessUnit.getEscLimitExcContact());
                    }
                    emailByLogin.put(gBusinessUnit.getEscLimitExcContact(), acIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                    nameByLogin.put(gBusinessUnit.getEscLimitExcContact(), fullName);
                    ccLogins.add(gBusinessUnit.getEscLimitExcContact());
                } else {
                    approvalGroupLogins(session, gBusinessUnit.getEscLimitExcContact(), businessUnit,
                            new HashSet<String>(), ccLogins, emailByLogin, nameByLogin, 0, true, moduleName);
                }
                return true;
            } else {
                return (escLevelLimit < 1 || level < escLevelLimit);
            }
        }
    }

    public boolean updateCCForEscalationForTm(Session session, Set<String> ccLogins, String currentLogin,
                                         String uptoLogin, String businessUnit, Map<String, String> emailByLogin,
                                         Map<String, String> nameByLogin, Boolean sendCC, long level, MODULE_NAME moduleName) throws Exception {
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        long escLevelLimit = !isNull(gBusinessUnit.getEscLevelLimit()) ? gBusinessUnit.getEscLevelLimit() : 0L;
        TmPersonnel tmPersonnel;
        if (currentLogin == null ? uptoLogin == null : currentLogin.equals(uptoLogin)) {
            if (escLevelLimit > 0 && level == escLevelLimit) {
                tmPersonnel = tmPersonnelDAO.getTmPersonnelByPersonnelId(gBusinessUnit.getEscLimitExcContact(), "");
                if(tmPersonnel != null) {
                    emailByLogin.put(gBusinessUnit.getEscLimitExcContact(), tmPersonnel.getEmail());
                    String fullName = StringHelper.getConcatenatedString(tmPersonnel.getFirstname(), tmPersonnel.getLastname());
                    nameByLogin.put(gBusinessUnit.getEscLimitExcContact(), fullName);
                    ccLogins.add(gBusinessUnit.getEscLimitExcContact());
                }
                return true;
            } else {
                return (escLevelLimit < 1 || level < escLevelLimit);
            }
        }
        if(sendCC == null) {
            AgentInfoDTO agentInfoEscalation = interfaceDAO.getAgentInfo(session, businessUnit, "CRONS", "ESCALATION", "CRONS");
            TEscalationOptions escalationOptions = new TEscalationOptions();
            if (agentInfoEscalation != null && agentInfoEscalation.getAgentOptions() != null && agentInfoEscalation.getAgentOptions().tEscalationOptions != null) {
                escalationOptions = agentInfoEscalation.getAgentOptions().tEscalationOptions;
            }
            if(agentInfoEscalation != null && "false".equals(escalationOptions.sendCC)){
                sendCC = false;
            } else {
                sendCC = true;
            }
        }
        if(!sendCC){
            return (escLevelLimit < 1 || level < escLevelLimit);
        }
        ccLogins.add(currentLogin);
        tmPersonnel = tmPersonnelDAO.getTmPersonnelByPersonnelId(currentLogin, "");
        if (tmPersonnel != null && StringUtils.isNotEmpty(tmPersonnel.getEmail())) {
            emailByLogin.put(currentLogin, tmPersonnel.getEmail());
            String fullName = StringHelper.getConcatenatedString(tmPersonnel.getFirstname(), tmPersonnel.getLastname());
            nameByLogin.put(currentLogin, fullName);
        }
        TmPersonnelBum personnelBum;
        if(session != null) {
            personnelBum = trainingManagementDAO.getTmPersonalBum(tmPersonnel.getPisn(), businessUnit, session);
        } else {
            personnelBum = trainingManagementDAO.getTmPersonalBum(tmPersonnel.getPisn(), businessUnit);
        }
        if (personnelBum != null && !isNullorEmpty(personnelBum.getSupervisor()) && !((escLevelLimit > 0) && level == escLevelLimit)) {
            return updateCCForEscalationForTm(session, ccLogins, personnelBum.getSupervisor(), uptoLogin, businessUnit, emailByLogin,
                    nameByLogin, sendCC, level + 1, moduleName);
        } else {
            if(escLevelLimit > 0 && level == escLevelLimit) {
                tmPersonnel = tmPersonnelDAO.getTmPersonnelByPersonnelId(gBusinessUnit.getEscLimitExcContact(), "");
                emailByLogin.put(gBusinessUnit.getEscLimitExcContact(), tmPersonnel.getEmail());
                String fullName = StringHelper.getConcatenatedString(tmPersonnel.getFirstname(), tmPersonnel.getLastname());
                nameByLogin.put(gBusinessUnit.getEscLimitExcContact(), fullName);
                ccLogins.add(gBusinessUnit.getEscLimitExcContact());
                return true;
            } else {
                return (escLevelLimit < 1 || level < escLevelLimit);
            }
        }
    }

    public void populateTemplateFieldsForCA(GNotificationTemplate template, Correct caRecord, String comments,
                                            TEmailOptions emailOptions, String formattedWhoResp, CaTaskPlan caTaskPlan) {
        template.setContentText(populateFieldsForCA(template.getContentText(), caRecord, false, comments, emailOptions,
                formattedWhoResp, caTaskPlan));
        template.setSubject(
                populateFieldsForCA(template.getSubject(), caRecord, true, comments, emailOptions, formattedWhoResp,caTaskPlan ));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public void populateTemplateFieldsForTm(GNotificationTemplate template, TmNotificationTemplateFieldsDTO templateFieldsDTO,
                                            TEmailOptions emailOptions) {
        String text = template.getContentText();

        //Class Scheduling fields
        text = text.replace("<CLASS ID>", String.valueOf(templateFieldsDTO.getTrainingClassSn()));
        text = text.replace("<NUMBER REGISTERED>", templateFieldsDTO.getNumRegistered() != null ? String.valueOf(templateFieldsDTO.getNumRegistered()) : "");
        text = text.replace("<MIN ATTENDEES>", templateFieldsDTO.getMinAttendees() != null ? String.valueOf(templateFieldsDTO.getMinAttendees()) : "");
        text = text.replace(" <INSTRUCTOR ID>", templateFieldsDTO.getInstructorId() != null ? templateFieldsDTO.getInstructorId() : "");
        text = text.replace("<SKILL LEVEL>", templateFieldsDTO.getSkillLevel() != null ? templateFieldsDTO.getSkillLevel() : "");
        text = text.replace("<FISRT NAME>", templateFieldsDTO.getPersonnelFirstName() != null ? templateFieldsDTO.getPersonnelFirstName() : "");
        text = text.replace("<LAST NAME>", templateFieldsDTO.getPersonnelLastName() != null ? templateFieldsDTO.getPersonnelLastName() : "");
        text = text.replace("<DATE COMPLETED>", templateFieldsDTO.getDateCompleted() != null ? String.valueOf(templateFieldsDTO.getDateCompleted()) : "");

        //Personnel to skill relation fields
        text = text.replace("<DATE SKILL EXPIRES>", templateFieldsDTO.getDateSkillExpires() != null ? String.valueOf(templateFieldsDTO.getDateSkillExpires()) : "");

        //Training Class fields
        text = text.replace("<Planned Start Date>", !isNull(templateFieldsDTO.getPlannedStartDate()) ?
                getDateStringWithoutTime(templateFieldsDTO.getPlannedStartDate()) : "&lt;no date specified&gt;");
        text = text.replace("<Course/Description>", !isNullorEmpty(templateFieldsDTO.getCourseDesc()) ? templateFieldsDTO.getCourseDesc() : "");

        template.setContentText(text);
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }


    public String populateFieldsForCA(String text, Correct caRecord, boolean forSubject, String comments,
                                      TEmailOptions emailOptions, String formattedWhoResp, CaTaskPlan caTaskPlan) {

        // Bug 2688227: CA reassignment emails must always contain a clickable record link in
        // the body. The link must NEVER be added to the subject — email clients render subjects
        // as plain text, so any injected HTML appears as visible tags. Guarded with !forSubject
        // so injection only runs for the body. URL format matches production (dot-state-name);
        // the routing fix lives in transfer.component.ts which now accepts both dot-state-name
        // and slash-path forms.
        if (!forSubject) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.correctiveaction" +
                 ".caidentification&casn=<casn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", sanitizeRecordLink(emailOptions.smtpHttpEmailOverrideServer));
                recordLink = recordLink.replace("<casn>", String.valueOf(caRecord.getCasn()));
                recordLink = recordLink.replace("<businessUnit>", caRecord.getBusinessUnit());
                if (text.contains(generateKeyForFields("Record Link"))) {
                    text = populateRecordLink(text, recordLink);
                } else {
                    text = text + "<br/><br/><a href=\"" + recordLink + "\">" + recordLink + "</a>";
                }
            } else if (text.contains(generateKeyForFields("Record Link"))) {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        } else if (text.contains(generateKeyForFields(true, "Record Link"))) {
            // Strip any <Record Link> token an admin accidentally placed in the subject.
            text = text.replace(generateKeyForFields(true, "Record Link"), "");
        }
        text = text.replace(generateKeyForFields(forSubject, "CA Number"), caRecord.getCanumber());
        text = text.replace(generateKeyForFields(forSubject, "CA Type"), caRecord.getCaType());
        text = text.replace(generateKeyForFields(forSubject, "CA Status"), caRecord.getCaStatus());
        text = text.replace(generateKeyForFields(forSubject, "Date Created"),
                sanitizeString(getDateString(caRecord.getCaDateCreat())));
        text = text.replace(generateKeyForFields(forSubject, "Supplier Number"), sanitizeString(caRecord.getCaSupplier()));
        String supplierName = "";
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(caRecord.getBusinessUnit());
        GVendor vendor = supplierDAO.getSupplier(caRecord.getCaSupplier(), caRecord.getBusinessUnit(),
                businessUnit.getParentBu());
        if (vendor != null) {
            supplierName = vendor.getVName();
        }
        text = text.replace(generateKeyForFields(forSubject, "Supplier Name"), sanitizeString(supplierName));
        text = text.replace(generateKeyForFields(forSubject, "Part Number"), sanitizeString(caRecord.getCaPn()));
        text = text.replace(generateKeyForFields(forSubject, "Work Order"), sanitizeString(caRecord.getWorkOrder()));
        text = text.replace(generateKeyForFields(forSubject, "PO Number"), sanitizeString(caRecord.getCaPo()));
        text = text.replace(generateKeyForFields(forSubject, "Project"), sanitizeString(caRecord.getCaProject()));
        text = text.replace(generateKeyForFields(forSubject, "Task Code"), sanitizeString(isNull(caTaskPlan) ? "" : caTaskPlan.getCorrectCode()));
        text = text.replace(generateKeyForFields(forSubject, "Task Description"), sanitizeString(isNull(caTaskPlan) ? "" : caTaskPlan.getCorrectLongDesc()));
        if (!isNull(caTaskPlan)) {
            String memoText = "";
            if (caTaskPlan.getTaskPlanMtsn() != null && caTaskPlan.getTaskPlanMtsn() > 0) {
                memoText = memoService.getMemoText(new MemoRequestDTO("CA", "A", caTaskPlan.getTaskPlanMtsn()), caTaskPlan.getBusinessUnit()).getText();
            }
            text = text.replace(generateKeyForFields(forSubject, "CA/PA Description"), sanitizeString(memoText));
            text = text.replace(generateKeyForFields(forSubject, "Task Sequence"), sanitizeString(String.valueOf(caTaskPlan.getTaskSequence())));
            text = text.replace(generateKeyForFields(forSubject, "Task Assigned To"),
                    sanitizeString(caTaskPlan.getAssignTo()));
            text = text.replace(generateKeyForFields(forSubject, "Task Assigned to Details"),
                    getLoginIdDetailsString(caTaskPlan.getAssignTo()));
        } else {
            text = text.replace(generateKeyForFields(forSubject, "CA/PA Description"), sanitizeString(""));
            text = text.replace(generateKeyForFields(forSubject, "Task Sequence"), sanitizeString(""));
            text = text.replace(generateKeyForFields(forSubject, "Task Assigned To"),
                    sanitizeString(""));
            text = text.replace(generateKeyForFields(forSubject, "Task Assigned to Details"),
                    sanitizeString(""));
        }
        // (CORRECT.CA_WHO_RESP is handled above so it also works in the subject)
        text = text.replace(generateKeyForFields(forSubject, "CORRECT.CA_WHO_RESP"), sanitizeString(caRecord.getCaWhoResp()));
        
        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("AC_IDS.FIRSTNAME, LASTNAME, EMAIL"), formattedWhoResp);
            text = text.replace(generateKeyForFields("CORRECT.DATE_MODIFIED"),
                    getDateString(caRecord.getDateModified()));
            text = text.replace(generateKeyForFields("CORRECT.BUSINESS_UNIT"), caRecord.getBusinessUnit());
            text = text.replace(generateKeyForFields("CORRECT.CA_SUMMARY"), sanitizeString(caRecord.getCaSummary()));
            text = text.replace(generateKeyForFields("CORRECT.CA_DATE_REQ"),
                    getDateString(caRecord.getCaDateReq()));
            text = text.replace(generateKeyForFields("CORRECT.CA_EXTENSION"),
                    getDateString(caRecord.getCaExtension()));
            if (!isNull(caTaskPlan)) {
                text = text.replace(generateKeyForFields("CA_TASK_PLAN.DATE_EXTENDED"),
                        getDateString(caTaskPlan.getDateExtended()));
                text = text.replace(generateKeyForFields("CA_TASK_PLAN.DATE_ACTION_DUE"),
                        getDateString(caTaskPlan.getDateActionDue()));
            } else {
                text = text.replace(generateKeyForFields("CA_TASK_PLAN.DATE_EXTENDED"), "");
                text = text.replace(generateKeyForFields("CA_TASK_PLAN.DATE_ACTION_DUE"), "");
            }

            text = text.replace(generateKeyForFields("CORRECT.WHO_MODIFIED"),
                    sanitizeString(caRecord.getWhoModified()));
            text = text.replace(generateKeyForFields("WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL"),
                    getLoginIdDetailsString(caRecord.getWhoModified()));

            text = text.replace(generateKeyForFields("CORRECT.CUSTOMER_NUMBER"), sanitizeString(caRecord.getCustomerNumber()));
            text = text.replace(generateKeyForFields("CORRECT.CUSTOMER_CANUMBER"), sanitizeString(caRecord.getCustomerCanumber()));
            text = text.replace(generateKeyForFields("CORRECT.CA_CONTRACT"), sanitizeString(caRecord.getCaContract()));
            text = text.replace(generateKeyForFields("CORRECT.CA_PRIORITY"), sanitizeString(caRecord.getCaPriority()));
            text = text.replace(generateKeyForFields("CORRECT.CA_END_ITEM_SN"), sanitizeString(caRecord.getCaEndItemSn()));
            text = text.replace(generateKeyForFields("CORRECT.CA_DRAW_NUM"), sanitizeString(caRecord.getCaDrawNum()));
            text = text.replace(generateKeyForFields("CORRECT.CA_DRAW_REV"), sanitizeString(caRecord.getCaDrawRev()));
            text = text.replace(generateKeyForFields("CORRECT.DATE_EFFECTIVENESS_DUE"), sanitizeString(getDateString(caRecord.getDateEffectivenessDue())));
            text = text.replace(generateKeyForFields("CORRECT.CA_FLW_ACTION_DUE"), sanitizeString(getDateStringWithoutTime(caRecord.getCaFlwActionDue())));

            // Bug 2688227: show the reassignment comment in the body. If the template has the
            // <WITH_COMMENTS> placeholder, substitute it; otherwise append the comment so it is
            // never silently dropped when the template omits the placeholder (parallels the
            // always-append record link). Nothing is appended when there is no comment.
            String caCommentText = isNullorEmpty(comments) ? "Summary" : "Summary: " + comments;
            if (text.contains(generateKeyForFields("WITH_COMMENTS"))) {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), caCommentText);
            } else if (!isNullorEmpty(comments)) {
                text = text + "<br/><br/>Summary: " + comments;
            }


        }
        return text;
    }

    public String getEmailErrorTextHeader(String templateDescription, String recordType, String recordNumber,
                                          String user) {
        String errorMsg = "Error Processing <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> " +
         "Notification Template <NT>\n" + "\n";
        errorMsg = errorMsg.replace("<RT>", recordType);
        errorMsg = errorMsg.replace("<RN>", recordNumber);
        if(!isNullorEmpty(user)) {
        errorMsg = errorMsg.replace("<USER>", user);
        }
        errorMsg = errorMsg.replace("<NT>", templateDescription);
        return errorMsg;
    }

    public String getEmailSuccessfulMessage(String templateDescription, String recordType, String recordNumber,
                                            String user) {
        String msg = "Successfully Sent <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> " +
         "Notification Template <NT>";
        msg = msg.replace("<RT>", recordType);
        msg = msg.replace("<RN>", recordNumber);
        if(!isNullorEmpty(user)) {
        msg = msg.replace("<USER>", user);
        }
        msg = msg.replace("<NT>", templateDescription);
        return msg;
    }

    public void writeEmailRecordForCh(ChIdentification chRecord, String templateDescription, String comments,
                                      boolean escalation) throws Exception {
        if (chRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default CH Escalation Template" : "Default CH Notification " +
                 "Template";
            }

            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(chRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }

            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(chRecord.getBusinessUnit());
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(
                    templateDescription, "CH", businessUnitList);
            populateTemplateFieldsForCH(notificationTemplate, chRecord, comments, emailOptions);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }

            String whoResp = chRecord.getChWhoResp();
            if (!userLogin.equals(whoResp)) {
                AcIds acIds = businessUnitDAO.getAcIds(whoResp);
                if (acIds != null && "T".equals(acIds.getReceiveChEmail())) {
                    Date today = dateUtils.getCurrentUTCDate();
                    List<String> toEmails = new ArrayList<>();
                    toEmails.add(acIds.getEmail());
                    GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

                    sendEmailAndInsertLogEmail(emailMsg, today,
                            getEmailErrorTextHeader(templateDescription, "Complaint Handling", chRecord.getChnumber(),
                                    chRecord.getChWhoResp()),
                            getEmailSuccessfulMessage(templateDescription, "Complaint Handling", chRecord.getChnumber(),
                                    chRecord.getChWhoResp()), emailOptions);
                }
            }
        }
    }

    public void populateTemplateFieldsForCH(GNotificationTemplate template, ChIdentification chRecord, String comments,
                                            TEmailOptions emailOptions) {
        template.setContentText(
                populateFieldsForCH(template.getContentText(), chRecord, false, comments, emailOptions));
        template.setSubject(populateFieldsForCH(template.getSubject(), chRecord, true, comments, emailOptions));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateFieldsForCH(String text, ChIdentification chRecord, boolean forSubject, String comments,
                                      TEmailOptions emailOptions) {
        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.complainthandling" +
                 ".chidentification&chsn=<chsn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", sanitizeRecordLink(emailOptions.smtpHttpEmailOverrideServer));
                recordLink = recordLink.replace("<chsn>", String.valueOf(chRecord.getChsn()));
                recordLink = recordLink.replace("<businessUnit>", chRecord.getBusinessUnit());
                text = populateRecordLink(text, recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }

        List<ChProduct> chProducts = complaintHandlingDAO.getChProducts(chRecord.getChsn(), chRecord.getBusinessUnit());
        List<String> partNumberList = new ArrayList<>();
        for (ChProduct chProduct : chProducts) {
            if (chProduct.getPartNumber() != null && !chProduct.getPartNumber().isEmpty()) {
                partNumberList.add(chProduct.getPartNumber());
            }
        }
        String partNumber = String.join(", ", partNumberList);

        List<ChProductStd> chProductsStandard = complaintHandlingDAO.getChProductsStandard(chRecord.getChsn(),
                chRecord.getBusinessUnit());
        List<String> rmaNumberList = new ArrayList<>();
        for (ChProductStd chProductStd : chProductsStandard) {
            if (chProductStd.getReturnAuthNumber() != null && !chProductStd.getReturnAuthNumber().isEmpty()) {
                rmaNumberList.add(chProductStd.getReturnAuthNumber());
            }
        }
        String rmaNumber = String.join(", ", rmaNumberList);

        text = text.replace(generateKeyForFields("Part Number"), sanitizeString(partNumberList.toString()));
        text = text.replace(generateKeyForFields("CH Number"), chRecord.getChnumber());
        text = text.replace(generateKeyForFields("CH Type"), chRecord.getChType());
        text = text.replace(generateKeyForFields("CH Status"), chRecord.getChStatus());
        text = text.replace(generateKeyForFields("Date Created"),
                sanitizeString(getDateString(chRecord.getChDateCreat())));
        text = text.replace(generateKeyForFields("Customer Number"), sanitizeString(chRecord.getCustomerNumber()));
        text = text.replace(generateKeyForFields("Customer Name"), sanitizeString(chRecord.getCustomerName()));
        text = text.replace(generateKeyForFields("Part Number"), sanitizeString(partNumber));
        text = text.replace(generateKeyForFields("RMA Number"), sanitizeString(rmaNumber));

        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CANUMBER"), chRecord.getChnumber());
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CHNUMBER"), chRecord.getChnumber());
            text = text.replace(generateKeyForFields("Ch Number"), chRecord.getChnumber());
            text = text.replace(generateKeyForFields("Ch Status"), chRecord.getChStatus());
            text = text.replace(generateKeyForFields("CUSTOMER_NUMBER"), sanitizeString(chRecord.getCustomerNumber()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CH_WHO_RESP"),
                    sanitizeString(chRecord.getChWhoResp()));
            text = text.replace(generateKeyForFields("CH_WHO_RESP"), sanitizeString(chRecord.getChWhoResp()));
            text = text.replace(generateKeyForFields("AC_IDS.FIRSTNAME, LASTNAME, EMAIL"),
                    getLoginIdDetailsString(chRecord.getChWhoResp()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.BUSINESS_UNIT"), chRecord.getBusinessUnit());
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.DATE_MODIFIED"),
                    getDateString(chRecord.getDateModified()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CH_SUMMARY"),
                    sanitizeString(chRecord.getChSummary()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.WHO_MODIFIED"),
                    sanitizeString(chRecord.getWhoModified()));
            text = text.replace(generateKeyForFields("WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL"),
                    getLoginIdDetailsString(chRecord.getWhoModified()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.REPORTED_BY_NAME"),
                    sanitizeString(chRecord.getReportedByName()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.REPORTED_BY_OCCUP"),
                    sanitizeString(chRecord.getReportedByOccup()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.REPORTED_BY_EMAIL"),
                    sanitizeString(chRecord.getReportedByEmail()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CH_QTY_CH"), ""+chRecord.getChQtyCh());
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CH_LOT_QTY"), ""+chRecord.getChLotQty());
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.CH_DATE_AWARE"),
                    getDateString(chRecord.getChDateAware()));
            text = text.replace(generateKeyForFields("CH_IDENTIFICATION.SOURCE_CODE"),
                    sanitizeString(chRecord.getReportedByName()));
            if (isNullorEmpty(comments)) {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), "without comment");
            } else {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), "with comment: " + comments);
            }
        }
        return text;
    }

    public void populateTemplateFieldsForDM(GNotificationTemplate template, DmDocument dmRecord, String comments,
                                            TEmailOptions emailOptions) {
        template.setContentText(
                populateFieldsForDM(template.getContentText(), dmRecord, false, comments, emailOptions));
        template.setSubject(populateFieldsForDM(template.getSubject(), dmRecord, true, comments, emailOptions));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateFieldsForDM(String text, DmDocument dmRecord, boolean forSubject, String comments,
                                      TEmailOptions emailOptions) {
        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=/app/documentmanagement/dmprocess" +
                 "/dmevaluation/dmparentdocument&dmsn=<dmsn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", sanitizeRecordLink(emailOptions.smtpHttpEmailOverrideServer));
                recordLink = recordLink.replace("<dmsn>", String.valueOf(dmRecord.getDmsn()));
                recordLink = recordLink.replace("<businessUnit>", dmRecord.getBusinessUnit());
                text = populateRecordLink(text, recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields(forSubject, "DM Number"), String.valueOf(dmRecord.getDmsn()));
        text = text.replace(generateKeyForFields(forSubject, "DM Type"), dmRecord.getDmTypeCode());
        text = text.replace(generateKeyForFields(forSubject, "DM Status"), dmRecord.getDmStatus());
        text = text.replace(generateKeyForFields(forSubject, "DM Title"), sanitizeString(dmRecord.getDocTitle()));

        // Extra fields to support default Notifications
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.DMSN"), String.valueOf(dmRecord.getDmsn()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.WHO_RESP"), sanitizeString(dmRecord.getWhoResp()));
        text = text.replace(generateKeyForFields(forSubject, "DM_WHO_RESP.FIRSTNAME_LASTNAME_EMAIL"),
                getLoginIdDetailsString(dmRecord.getWhoResp()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.DATE_MODIFIED"),
                getDateString(dmRecord.getDateModified()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.BUSINESS_UNIT"), dmRecord.getBusinessUnit());
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.OWNER"), sanitizeString(dmRecord.getOwner()));
        text = text.replace(generateKeyForFields(forSubject, "DM_OWNER.FIRSTNAME_LASTNAME_EMAIL"),
                getLoginIdDetailsString(dmRecord.getOwner()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.DOC_AUTHOR"), sanitizeString(dmRecord.getDocAuthor()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.CHECKEDOUT_BY"), sanitizeString(dmRecord.getCheckedoutBy()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.DATE_CHECKEDOUT"),
                getDateString(dmRecord.getDateCheckedout()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.PROJECT"), sanitizeString(dmRecord.getProject()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.DM_CATEGORY"), sanitizeString(dmRecord.getDmCategory()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.DEPT_NUMBER"), sanitizeString(dmRecord.getDeptNumber()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.DM_WHO_RESP"), sanitizeString(dmRecord.getWhoResp()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.WHO_MODIFIED"),
                sanitizeString(dmRecord.getWhoModified()));
        text = text.replace(generateKeyForFields(forSubject, "WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL"),
                getLoginIdDetailsString(dmRecord.getWhoModified()));
        text = text.replace(generateKeyForFields(forSubject, "DM_DOCUMENT.DOCUMENT_IDENTIFIER"),
                sanitizeString(dmRecord.getDocumentIdentifier()));

        if (isNullorEmpty(comments)) {
            text = text.replace(generateKeyForFields(forSubject, "WITH_COMMENTS"), "Reassignment Comment: " + "");
        } else {
            comments = removeFirstNewLine(comments);
            comments = replaceAllPTags(comments);
            text = text.replace(generateKeyForFields(forSubject, "WITH_COMMENTS"), "Reassignment Comment: " + comments);
        }
        String evalComment = "",  relComment = "";
        if(dmRecord.getEvalMtsn() != null) {
            MemoRequestDTO req = new MemoRequestDTO("DM", "A", dmRecord.getEvalMtsn());
            evalComment = memoService.getMemoText(req, dmRecord.getBusinessUnit()).getText();
        }
        if(dmRecord.getRelMtsn() != null) {
            MemoRequestDTO req = new MemoRequestDTO("DM", "A", dmRecord.getRelMtsn());
            relComment = memoService.getMemoText(req, dmRecord.getBusinessUnit()).getText();
        }
        evalComment = removeFirstNewLine(evalComment);
        evalComment = replaceAllPTags(evalComment);
        text = text.replace(generateKeyForFields(forSubject, "EVAL_COMMENTS"), "Evaluation comment: " + evalComment);
        relComment = relComment.replaceAll("\n","<br>");
        relComment = removeFirstNewLine(relComment);
        relComment = replaceAllPTags(relComment);
        text = text.replace(generateKeyForFields(forSubject, "REL_COMMENTS"), "Release comment: " + relComment);


        return text;
    }

    public EmailResponseDTO writeEmailRecordForNcTaskPlanning(Nonconform ncRecord, String templateDescription,
                                                              String comments, boolean escalation,
                                                              boolean sendToSupervisor, String lastEscalationId,
                                                              String ncTaskPlanAssignTo) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        String toId = "";
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(lastEscalationId, ncRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = ncTaskPlanAssignTo;
        }

        String userLogin = "";
        try {
            userLogin = userInfo.getLoginId();
        } catch (Exception e) {
            // will arrive here if coming from cron job, as there is no userInfo object
        }

        if (!isNullorEmpty(toId) && !userLogin.equals(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(ncRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                response = false;
                showErrorLogForInactiveApprovalGroups("NC", toId, escalation, ncRecord.getBusinessUnit(), ncRecord.getNcWhoResp(), "G");
            } else {
                response = writeEmailRecordForNc(ncRecord, templateDescription, comments, escalation, toId, "",
                        ncTaskPlanAssignTo, false, false, false, null, null);
            }
            if(toId != null && !TipUtils.isApprovalGroup(toId)) {
                acIds = businessUnitDAO.getAcIds(toId);
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
            emailResponse.setSentSuccess(true);
        }

        if (response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        return emailResponse;
    }

    public EmailResponseDTO writeEmailRecordForCa(Correct caRecord, String templateDescription, String comments,
                                                  boolean escalation, boolean sendToSupervisor, String taskAssignee, String lastTaskEscalationId, boolean isTaskNotification, CaTaskPlan caTaskPlan) throws Exception {
        Boolean response = false;
        AcIds acIds = null;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        String toId = "";
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(isTaskNotification ? lastTaskEscalationId : caRecord.getLastEscLoginid() , caRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = isTaskNotification ? taskAssignee : caRecord.getCaWhoResp();
        }
        if (!isNullorEmpty(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(caRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                response = false;
                showErrorLogForInactiveApprovalGroups("CA", toId, escalation, caRecord.getBusinessUnit(), caRecord.getCaWhoResp(), "G");
            } else {
                response = writeEmailRecordForCa(caRecord, templateDescription, comments, escalation, toId, "", isTaskNotification, taskAssignee, false, caTaskPlan, false, false);
            }
        } else {
            emailResponse.setSupervisorNotFound(
                    true); // 39589: if there is no AC_IDS_BUM.SUPERVISOR then the email and date next escalation
                    // will stop
            emailResponse.setSentSuccess(true); // mocking
        }
        if(toId != null && !TipUtils.isApprovalGroup(toId)) {
            acIds = businessUnitDAO.getAcIds(toId);
        } else if (toId != null && TipUtils.isApprovalGroup(toId)) {
            String primaryLoginId = getPrimaryLoginIdForCa(toId, caRecord.getBusinessUnit());
            if(primaryLoginId != "") {
                acIds = businessUnitDAO.getAcIds(primaryLoginId);
            }
        }
        if (response) {
            emailResponse.setSentSuccess(response);
            emailResponse.setLastSuccessfulSentId(acIds);
        }

        return emailResponse;
    }

    public EmailResponseDTO writeEmailRecordForTm(TmNotificationTemplateFieldsDTO templateFieldsDTO, String templateDescription,
                                                  boolean escalation, boolean sendToSupervisor, String subject) throws Exception {
        Boolean response = false;
        TmPersonnel personnel = null;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        String toId = "";
        if (sendToSupervisor && !isNullorEmpty(templateFieldsDTO.getLastEscLoginId())) {
            List<TmPersonnel> lastEscalatedPersonnels = trainingManagementDAO.getTmPersonnelByPersonnelId(templateFieldsDTO.getLastEscLoginId());
            if(lastEscalatedPersonnels != null && lastEscalatedPersonnels.size() > 0) {
                TmPersonnelBum personnelBum = trainingManagementDAO.getTmPersonalBum(lastEscalatedPersonnels.get(0).getPisn(), templateFieldsDTO.getBusinessUnit());
                if(personnelBum != null && personnelBum.getSupervisor() != null) {
                    List<TmPersonnel> supervisors = trainingManagementDAO.getTmPersonnelByPersonnelId(personnelBum.getSupervisor());
                    if(supervisors != null && supervisors.size() > 0) {
                        toId = supervisors.get(0).getPersonnelId();
                    }
                }
            }
        } else {
            toId = templateFieldsDTO.getPersonnelId();
        }
        if (!isNullorEmpty(toId)) {
            List<String> toIds = new ArrayList<>();
            toIds.add(toId);
            response = writeEmailRecordForTm(templateFieldsDTO, templateDescription, toIds, subject, escalation);
        } else {
            emailResponse.setSupervisorNotFound(true);
            emailResponse.setSentSuccess(true);
        }
        if(toId != null) {
            List<TmPersonnel> personnels = trainingManagementDAO.getTmPersonnelByPersonnelId(toId);
            if (personnels != null && !personnels.isEmpty()) {
                personnel = personnels.get(0);
            }
        }
        if (response) {
            emailResponse.setSentSuccess(response);
            emailResponse.setLastSentSuccessfulPersonnelId(personnel);
        }

        return emailResponse;
    }

    public EmailResponseDTO writeEmailRecordForCh(ChIdentification chRecord, String templateDescription,
                                                  String comments, boolean escalation,
                                                  boolean sendToSupervisor, String ccLoginId, boolean isProcessing) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        String toId = "";
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(chRecord.getLastEscLoginid(), chRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = chRecord.getChWhoResp();
        }
        if (!isNullorEmpty(toId)) {
            if(!TipUtils.isApprovalGroup(toId)) {
                acIds = businessUnitDAO.getAcIds(toId);
            }
            List<String> buList = businessUnitService.getBusinessUnitList(chRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                response = false;
                showErrorLogForInactiveApprovalGroups("CH", toId, escalation, chRecord.getBusinessUnit(), chRecord.getChWhoResp(), "G");
            } else {
                response = writeEmailRecordForCh(chRecord, templateDescription, comments, escalation, toId, acIds, ccLoginId, false, isProcessing);
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
            emailResponse.setSentSuccess(true);
        }
        if (response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        /*List<String> buList = new ArrayList();
        buList.add(chRecord.getBusinessUnit());
        if (!escalation) {
            List<GApprGroupsToLoginRel> approvalToLoginRel = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(
                    chRecord.getChWhoResp(), buList);
            if (approvalToLoginRel != null && approvalToLoginRel.size() > 0) {
                for (GApprGroupsToLoginRel relRecord : approvalToLoginRel) {
                    acIds = businessUnitDAO.getAcIds(relRecord.getLoginid());
                    boolean sent = writeEmailRecordForCh(chRecord, templateDescription, comments, escalation, toId,
                            acIds, ccLoginId, false);
                    if (sent) {
                        emailResponse.setLastSuccessfulSentId(acIds);
                        emailResponse.setSentSuccess(sent);
                    }
                }
            }
        }*/
        return emailResponse;
    }

    @Transactional
    public boolean writeEmailRecordForCh(ChIdentification chRecord, String templateDescription, String comments,
                                         boolean escalation, String toId, AcIds acIds, String ccLoginId, boolean forApprovalRow, boolean isProcessing) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForCh(session, chRecord, templateDescription, comments, escalation, toId, acIds, ccLoginId, forApprovalRow, isProcessing);

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }


    public Boolean writeEmailRecordForCh(Session session, ChIdentification chRecord,
                                         String templateDescription, String comments, boolean escalation, String toId,
                                         AcIds acIds, String ccLoginId, boolean forApprovalRow, boolean isProcessing) throws Exception {
        Boolean response = true;
        if (chRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default CH Escalation Template" : "Default CH Notification " +
                 "Template";
            }
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, chRecord.getBusinessUnit(), "CRONS", "EMAIL",
                    "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(chRecord.getBusinessUnit());

            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "CH", businessUnitList);
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(chRecord.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("CH");
                notificationTemplate.setSubject(escalation ? "CH Escalation" : "CH Notification");
                notificationTemplate.setDescription("Template Not Found");
            }

            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            if (StringUtils.isEmpty(toId)) {
                toId = chRecord.getChWhoResp();
            }
            String rtype = "U";
            if (TipUtils.isApprovalGroup(toId)) {
                approvalGroupLogins(session, toId, chRecord.getBusinessUnit(), primaryLogins, ccLogins, emailByLogin,
                        nameByLogin, 0, false, MODULE_NAME.CH, false, forApprovalRow);
                rtype = "G";
            } else {
                if (acIds != null && "T".equals(acIds.getReceiveChEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                    primaryLogins.add(toId);
                    emailByLogin.put(toId, acIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                    nameByLogin.put(toId, fullName);

                    if (escalation && !updateCCForEscalation(session, ccLogins, chRecord.getChWhoResp(), toId,
                            chRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.CH)) {
                        return true;
                    }
                }
            }

            if (StringUtils.isNotEmpty(ccLoginId)) {
                if (TipUtils.isApprovalGroup(ccLoginId)) {
                    approvalGroupLogins(session, ccLoginId, chRecord.getBusinessUnit(), primaryLogins, ccLogins,
                            emailByLogin, nameByLogin, 0, true, MODULE_NAME.CH);
                } else {
                    AcIds acIdForCC = businessUnitDAO.getAcIds(session, ccLoginId);
                    if (acIdForCC != null && "T".equals(acIdForCC.getReceiveChEmail()) && StringUtils.isNotEmpty(acIdForCC.getEmail())) {
                        ccLogins.add(ccLoginId);
                        emailByLogin.put(ccLoginId, acIdForCC.getEmail());
                        String fullName = StringHelper.getConcatenatedString(acIdForCC.getFirstname(), acIdForCC.getLastname());
                        nameByLogin.put(ccLoginId, fullName);
                    }
                }
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }
            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

//            if (primaryLogins.isEmpty() && !ccLogins.isEmpty()) {
//                primaryLogins.addAll(ccLogins);
//                ccLogins.removeAll(ccLogins);
//            }

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            response &= sendCHEmail(session, notificationTemplate, templateDescription, escalation, chRecord, emailOptions,
                    rtype, comments, primaryLogins, ccLogins, emailByLogin, nameByLogin);

            if (!escalation && isProcessing) {
                GNotificationTemplate subscriberNotificationTemplate = new GNotificationTemplate();
                if (notificationTemplateDb != null) {
                    BeanUtils.copyProperties(notificationTemplateDb, subscriberNotificationTemplate);
                } else {
                    subscriberNotificationTemplate.setBusinessUnit(chRecord.getBusinessUnit());
                    subscriberNotificationTemplate.setContent("");
                    subscriberNotificationTemplate.setContentText("");
                    subscriberNotificationTemplate.setFromEmail("SMTP_USERNAME");
                    subscriberNotificationTemplate.setModuleType("CH");
                    subscriberNotificationTemplate.setSubject(escalation ? "CH Escalation" : "CH Notification");
                    subscriberNotificationTemplate.setDescription("Template Not Found");
                }
                String sep = System.lineSeparator();
                subscriberNotificationTemplate.setContentText(
                        subscriberNotificationTemplate.getContentText() + sep + sep + "Note: You are receiving this " +
                                "message as part of the subscription.");
                Set<String> subscriberLogins = new HashSet<>();
                Map<String, String> subscriberEmailByLogin = new HashMap<>();
                Map<String, String> subscriberNameByLogin = new HashMap<>();
                getChSubscriptions(chRecord.getChsn(), chRecord.getBusinessUnit(), subscriberLogins,
                        subscriberEmailByLogin, subscriberNameByLogin);
                subscriberLogins.removeAll(primaryLogins);
                subscriberLogins.remove(userLogin);
                response &= sendCHEmail(session, subscriberNotificationTemplate, templateDescription, escalation,
                        chRecord, emailOptions, rtype, comments, subscriberLogins, new HashSet<>(),
                        subscriberEmailByLogin, subscriberNameByLogin);
            }
        }
        session.flush();
        return response;
    }

    private void getChSubscriptions(long chsn, String bu, Set<String> subLogins, Map<String, String> emailByLogin, Map<String, String> nameByLogin) {
        ChSubscriptionListRequestDTO req = new ChSubscriptionListRequestDTO();
        req.setChsn(chsn);
        req.setBusinessUnit(bu);
        List<ChSubscriptionInfoDTO> subscriptions = subscriptionDAO.getChSubscriptionList(null, req, true);
        for (ChSubscriptionInfoDTO dto : subscriptions) {
            String login = dto.getLoginId();
            subLogins.add(login);
            emailByLogin.put(login, dto.getEmail());
            String fullName = StringHelper.getConcatenatedString(dto.getFirstName(), dto.getLastName());
            nameByLogin.put(login, fullName);
        }
    }

    public EmailResponseDTO writeEmailRecordForDm(DmDocument dmRecord, String templateDescription, String comments,
                                                  boolean escalation, boolean sendToSupervisor) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        String toId = "";
        AcIds acIds = null;
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(dmRecord.getLastEscLoginid(), dmRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = dmRecord.getWhoResp();
        }

        String userLogin = "";
        try {
            userLogin = userInfo.getLoginId();
        } catch (Exception e) {
            // will arrive here if coming from cron job, as there is no userInfo object
        }

        if (!userLogin.equals(toId)) {

            if (!isNullorEmpty(toId)) {
                if(!TipUtils.isApprovalGroup(toId)) {
                    acIds = businessUnitDAO.getAcIds(toId);
                }
                List<String> buList = businessUnitService.getBusinessUnitList(dmRecord.getBusinessUnit());
                if(isInActiveApprovalGroups(toId, buList)) {
                    response = false;
                    showErrorLogForInactiveApprovalGroups("DM", toId, escalation, dmRecord.getBusinessUnit(), dmRecord.getWhoResp(), "G");
                } else {
                    response = writeEmailRecordForDm(dmRecord, templateDescription, comments, escalation, toId,
                            "", false, null);
                }
            } else {
                emailResponse.setSupervisorNotFound(true);
                emailResponse.setSentSuccess(true);
            }
            if (response) {
                emailResponse.setLastSuccessfulSentId(acIds);
                emailResponse.setSentSuccess(response);
            }
        }
        if (!escalation) {
            List<String> buList = new ArrayList();
            buList.add(dmRecord.getBusinessUnit());
            List<GApprGroupsToLoginRel> approvalToLoginRel = gApprGroupsToLoginRelDAO.getGApprGroupsToLoginRelRecords(
                    dmRecord.getWhoResp(), buList);
            if (approvalToLoginRel != null && approvalToLoginRel.size() > 0) {
                for (GApprGroupsToLoginRel relRecord : approvalToLoginRel) {
                    if (!userLogin.equals(relRecord.getLoginid())) {
                        acIds = businessUnitDAO.getAcIds(relRecord.getLoginid());
                        boolean sent = writeEmailRecordForDm(dmRecord, templateDescription, comments, escalation,
                                acIds);
                        if (sent) {
                            emailResponse.setLastSuccessfulSentId(acIds);
                            emailResponse.setSentSuccess(sent);
                        }
                    }
                }
            }
        }

        return emailResponse;
    }

    public Boolean writeEmailRecordForDm(DmDocument dmRecord, String templateDescription, String comments,
                                         boolean escalation, AcIds acIds) throws Exception {
        Boolean response = false;

        String userLogin = "";
        try {
            userLogin = userInfo.getLoginId();
        } catch (Exception e) {
            // will arrive here if coming from cron job, as there is no userInfo object
        }

        if (dmRecord != null && acIds != null && !userLogin.equals(acIds.getLoginid())) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default DM Escalation Template" : "Default DM Notification " +
                 "Template";
            }

            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(dmRecord.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }

            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(dmRecord.getBusinessUnit());
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(
                    templateDescription, "DM", businessUnitList);
            populateTemplateFieldsForDM(notificationTemplate, dmRecord, comments, emailOptions);

            Date today = dateUtils.getCurrentUTCDate();
            List<String> toEmails = new ArrayList<>();
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, escalation);

            Future<Boolean> emailSendingFuture = sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Document Management",
                            String.valueOf(dmRecord.getDmsn()), dmRecord.getWhoResp()),
                    getEmailSuccessfulMessage(templateDescription, "Document Management",
                            String.valueOf(dmRecord.getDmsn()), dmRecord.getWhoResp()), emailOptions);
            response = emailSendingFuture.get();
        }
        return response;
    }

    public void sendEmailNotificationForTransactedComponent(GItemMaster itemMaster, String templateDescription,
                                                            AcIds planner,
                                                            UpdateLotTransactionRecordRequestDTO lotTransactionDetails,
                                                            UpdateSnTransactionRecordRequestDTO snTransactionDetails) throws Exception {
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(userInfo.getBusinessUnit());
        GNotificationTemplate notificationTemplate = null;
        if (!isNullorEmpty(templateDescription)) {
            notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, "TCM",
                    businessUnitList);
        }
        notificationTemplate = notificationTemplate != null ? populateTemplateFieldsForTcmNotification(
                notificationTemplate, lotTransactionDetails, snTransactionDetails) : null;
        List<String> toEmails = new ArrayList();
        toEmails.add(planner.getEmail());
        GEmailMsgWeb emailMsg = new GEmailMsgWeb();
        if (notificationTemplate == null) {
            //Forming email log message
            emailMsg.setRecipientCode(planner.getLoginid());
            emailMsg.setRecipientType("U");
            emailMsg.setRecipntEmailAddr(String.join(";", toEmails));
            String messageType = "";
            messageType = messageType + "TCM";
            emailMsg.setMessageType(messageType);
            emailMsg.setMessageText("");
            emailMsg.setComments("");
            emailMsg.setEnteredDate(dateUtils.getCurrentUTCDate());
            emailMsg.setSentDate(null);
            emailMsg.setrStatus("A");
            emailMsg.setBusinessUnit(userInfo.getBusinessUnit());
            emailMsg.setMessageText2(null);
            emailMsg.setReportType(null);
            emailMsg.setPrimaryLogins(planner.getLoginid());
            emailMsg.setCcLogins(null);
            emailMsg.setCcEmailAddr(null);
            emailMsg.setMessageMtsn(0);
            emailMsg.setRecipntEmailAddr2(null);
            emailMsg.setCcEmailAddr2(null);
            emailMsg.setDocumentSn(null);
            emailMsg.setSiteCode(null);
            String errorMessage = "No TCM 'Material Over Consumption Notification Template' exists in IM Setup. " +
             "Unable to send Over-Consumption Notification";
            emailMsg.setrStatus("E");
            emailMsg.setSentDate(dateUtils.getCurrentUTCDate());
            emailMsg.setBothMessageText(errorMessage);

        } else {
            emailMsg = createEmailMsgWeb(notificationTemplate, planner, toEmails, dateUtils.getCurrentUTCDate(), false);
            try {
                sendEmailNotificationUsingTemplate(notificationTemplate, planner);
                //Forming success message
                EmailNotificationSuccessOrErrorMessageDTO successMsgDTO =
                 new EmailNotificationSuccessOrErrorMessageDTO();
                successMsgDTO.setSuccessMsg(
                        "Successfully Sent TCM Material Over Consumption Notification for Work Order: <WO>, " +
                         "Component: <CMP>, Planner: Planner <LOGIN>");
                successMsgDTO.setWorkOrder(
                        lotTransactionDetails != null ? lotTransactionDetails.getWorkOrder() :
                         (snTransactionDetails != null ? snTransactionDetails.getWorkOrder() : null));
                successMsgDTO.setPartNumber(
                        lotTransactionDetails != null ? (lotTransactionDetails.getTransactionRecord() != null ?
                         lotTransactionDetails.getTransactionRecord().getPartNumber() : null) :
                          (snTransactionDetails != null ? (snTransactionDetails.getTransactionRecord() != null ?
                           snTransactionDetails.getTransactionRecord().getPartNumber() : null) : null));
                successMsgDTO.setLoginId(planner.getLoginid());
                String successMessage = formEmailNotificationSuccessOrErrorMsg(successMsgDTO, true);
                emailMsg.setrStatus("D");
                emailMsg.setSentDate(dateUtils.getCurrentUTCDate());
                emailMsg.setBothMessageText(successMessage);
            } catch (Exception e) {
                String errorMessageHeader = "Error Processing TCM Material Over Consumption Notification for Work " +
                 "Order: <WO>, Component: <CMP>\n";
                if (e.getMessage().equals("HAS_NO_EMAIL_ADDRESS")) {
                    EmailNotificationSuccessOrErrorMessageDTO errorMsgDTO =
 new EmailNotificationSuccessOrErrorMessageDTO();
                    errorMsgDTO.setErrorMsg(
                            errorMessageHeader + "Planner <LOGIN> does not have an associated Email Address");
                    errorMsgDTO.setLoginId(planner.getLoginid());
                    errorMsgDTO.setWorkOrder(
                            lotTransactionDetails != null ? lotTransactionDetails.getWorkOrder() :
                             (snTransactionDetails != null ? snTransactionDetails.getWorkOrder() : null));
                    errorMsgDTO.setPartNumber(
                            lotTransactionDetails != null ? (lotTransactionDetails.getTransactionRecord() != null ?
                             lotTransactionDetails.getTransactionRecord().getPartNumber() : null) :
                              (snTransactionDetails != null ? (snTransactionDetails.getTransactionRecord() != null ?
 snTransactionDetails.getTransactionRecord().getPartNumber() : null) : null));
                    String errorMessage = formEmailNotificationSuccessOrErrorMsg(errorMsgDTO, false);
                    emailMsg.setrStatus("E");
                    emailMsg.setSentDate(dateUtils.getCurrentUTCDate());
                    emailMsg.setBothMessageText(errorMessage);
                } else {
                    EmailNotificationSuccessOrErrorMessageDTO errorMsgDTO =
                     new EmailNotificationSuccessOrErrorMessageDTO();
                    errorMsgDTO.setErrorMsg(errorMessageHeader + e.getMessage());
                    errorMsgDTO.setWorkOrder(
                            lotTransactionDetails != null ? lotTransactionDetails.getWorkOrder() :
                             (snTransactionDetails != null ? snTransactionDetails.getWorkOrder() : null));
                    errorMsgDTO.setPartNumber(
                            lotTransactionDetails != null ? (lotTransactionDetails.getTransactionRecord() != null ?
                                    lotTransactionDetails.getTransactionRecord().getPartNumber() : null) :
                                    (snTransactionDetails != null ? (snTransactionDetails.getTransactionRecord() != null ?
                                      snTransactionDetails.getTransactionRecord().getPartNumber() : null) : null));
                    String errorMessage = formEmailNotificationSuccessOrErrorMsg(errorMsgDTO, false);
                    emailMsg.setrStatus("E");
                    emailMsg.setSentDate(dateUtils.getCurrentUTCDate());
                    emailMsg.setBothMessageText(errorMessage);
                    logger.error("Email not sent", e);
                }
            }
        }
        //Inserting Log
        try {
            emailMsgWebDAO.insertEmailMsgWebRecord(emailMsg);
        } catch (Exception e) {
            System.err.println(e.getMessage());
        }
    }

    public void sendEmailNotificationUsingTemplate(GNotificationTemplate notificationTemplate,
                                                   AcIds loginId) throws Exception {
        String email = loginId.getEmail();
        if (!isNullorEmpty(email)) {
            try {
                AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(notificationTemplate.getBusinessUnit(), "CRONS",
                        "EMAIL", "CRONS");
                TEmailOptions emailOptions = new TEmailOptions();
                if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                    emailOptions = agentInfo.getAgentOptions().tEmailOptions;
                }
                SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(emailOptions, email, notificationTemplate.getFromEmail(), emailOptions.smtpUserName, 
                        notificationTemplate.getSubject(),
                        notificationTemplate.getContentText(), "", dateUtils.getCurrentUTCDate(), true, 
                        false, true);
                EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, notificationService, notificationTemplateService, emailMsgWebDAO, oAuthTokenService);
                ExecutorService executor = executorService.getInstance();
                executor.submit(emailSendingService);
            } catch (Exception e) {
                throw e;
            }
        } else {
            Exception e = new Exception("HAS_NO_EMAIL_ADDRESS");
            throw e;
        }
    }

    public GNotificationTemplate populateTemplateFieldsForTcmNotification(GNotificationTemplate notificationTemplate,
                                                                          UpdateLotTransactionRecordRequestDTO lotTransactionDetails,
                                                                          UpdateSnTransactionRecordRequestDTO snTransactionDetails) {
        String text = notificationTemplate.getContentText();
        String planningGroup = "";
        String workOrder = "";
        String project = "";
        String subinventory = "";
        String lotCode = "";
        String totalRequiredQuantity = "";
        String issuedQuantity = "";
        String lowerPartNumber = "";
        if (lotTransactionDetails != null) {
            planningGroup = lotTransactionDetails.getTransactionRecord().getPlanningGroup() != null ?
                    lotTransactionDetails.getTransactionRecord().getPlanningGroup() : planningGroup;
            project = lotTransactionDetails.getProject() != null ? lotTransactionDetails.getProject() : project;
            workOrder = lotTransactionDetails.getWorkOrder() != null ? lotTransactionDetails.getWorkOrder() : workOrder;
            subinventory = lotTransactionDetails.getTransactionRecord().getSubinventory() != null ?
             lotTransactionDetails.getTransactionRecord().getSubinventory() : subinventory;
            lotCode = lotTransactionDetails.getTransactionRecord().getLotNumber() != null ?
                    lotTransactionDetails.getTransactionRecord().getLotNumber() : lotCode;
            totalRequiredQuantity = lotTransactionDetails.getTotalRequiredQuantity() != null ?
                    lotTransactionDetails.getTotalRequiredQuantity().toString() : totalRequiredQuantity;
            issuedQuantity = lotTransactionDetails.getIssuedQuantity() != null ?
                    lotTransactionDetails.getIssuedQuantity().toString() : issuedQuantity;
            lowerPartNumber = lotTransactionDetails.getLowerLevelPartNumber() != null ?
             lotTransactionDetails.getLowerLevelPartNumber() : lowerPartNumber;

        } else if (snTransactionDetails != null) {
            planningGroup = snTransactionDetails.getTransactionRecord().getPlanningGroup() != null ?
             snTransactionDetails.getTransactionRecord().getPlanningGroup() : planningGroup;
            workOrder = snTransactionDetails.getWorkOrder() != null ? snTransactionDetails.getWorkOrder() : workOrder;
            project = snTransactionDetails.getProject() != null ? snTransactionDetails.getProject() : project;
            subinventory = snTransactionDetails.getTransactionRecord().getSubinventory() != null ?
             snTransactionDetails.getTransactionRecord().getSubinventory() : subinventory;
            lotCode = snTransactionDetails.getTransactionRecord().getLotNumber() != null ?
             snTransactionDetails.getTransactionRecord().getLotNumber() : lotCode;
            totalRequiredQuantity = snTransactionDetails.getTotalRequiredQuantity() != null ?
             snTransactionDetails.getTotalRequiredQuantity().toString() : totalRequiredQuantity;
            issuedQuantity = snTransactionDetails.getIssuedQuantity() != null ?
                    snTransactionDetails.getIssuedQuantity().toString() : issuedQuantity;
            lowerPartNumber = snTransactionDetails.getLowerLevelPartNumber() != null ?
             lotTransactionDetails.getLowerLevelPartNumber() : lowerPartNumber;
        }
        if (text.contains(generateKeyForFields("Planning Group"))) {
            text = text.replace(generateKeyForFields("Planning Group"), planningGroup);
        }
        if (text.contains(generateKeyForFields("Work Order"))) {
            text = text.replace(generateKeyForFields("Work Order"), workOrder);
        }
        if (text.contains(generateKeyForFields("Project"))) {
            text = text.replace(generateKeyForFields("Project"), project);
        }
        if (text.contains(generateKeyForFields("Lot Code"))) {
            text = text.replace(generateKeyForFields("Lot Code"), lotCode);
        }
        if (text.contains(generateKeyForFields("Subinventory"))) {
            text = text.replace(generateKeyForFields("Subinventory"), subinventory);
        }
        if (text.contains(generateKeyForFields("Total Required Quantity"))) {
            text = text.replace(generateKeyForFields("Total Required Quantity"), totalRequiredQuantity);
        }
        if (text.contains(generateKeyForFields("Issued Quantity"))) {
            text = text.replace(generateKeyForFields("Issued Quantity"), issuedQuantity);
        }
        if (text.contains(generateKeyForFields("Component"))) {
            text = text.replace(generateKeyForFields("Component"), lowerPartNumber);
        }
        notificationTemplate.setContentText(text);
        return notificationTemplate;
    }

    public String formEmailNotificationSuccessOrErrorMsg(EmailNotificationSuccessOrErrorMessageDTO successOrErrorMsgDTO,
                                                         boolean isSuccess) {
        String message = isSuccess ? successOrErrorMsgDTO.getSuccessMsg() : successOrErrorMsgDTO.getErrorMsg();
        if (successOrErrorMsgDTO.getWorkOrder() != null) {
            message = message.replace("<WO>", successOrErrorMsgDTO.getWorkOrder());
        }
        if (successOrErrorMsgDTO.getPartNumber() != null) {
            message = message.replace("<CMP>", successOrErrorMsgDTO.getPartNumber());
        }
        if (successOrErrorMsgDTO.getLoginId() != null) {
            message = message.replace("<LOGIN>", successOrErrorMsgDTO.getLoginId());
        }
        return message;
    }

    @Transactional
    public EmailResponseDTO writeEmailRecordForAm(AmRecord amRecord, String templateDescription, String comments,
                                                  boolean escalation, boolean sendToSupervisor, boolean useToBeAudited) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;

        String toId = "";
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(amRecord.getLastEscLoginid(), amRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            if(useToBeAudited) {
                toId = amRecord.getToBeAudited();
            } else {
            toId = amRecord.getAssignedTo();
        }
        }

        Session session = sessionFactory.getCurrentSession();
        if (!isNullorEmpty(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(amRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                response = false;
                showErrorLogForInactiveApprovalGroups("AM", toId, escalation, amRecord.getBusinessUnit(), amRecord.getAssignedTo(), "G");
            } else {
                response = writeEmailRecordForAm(session, amRecord, templateDescription, comments, escalation, toId, "", useToBeAudited);
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
            emailResponse.setSentSuccess(true);
        }
        if(toId != null && !TipUtils.isApprovalGroup(toId)) {
            acIds = businessUnitDAO.getAcIds(session, toId);
        }
        if (response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }

        return emailResponse;
    }

    @Transactional
    public boolean writeEmailRecordForAm(AmRecord amRecord, String templateDescription, String comments,
                                         boolean escalation, String toId, String ccLoginId) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return writeEmailRecordForAm(session, amRecord, templateDescription, comments, escalation, toId, ccLoginId);
    }

    public boolean writeEmailRecordForAm(Session session, AmRecord amRecord, String templateDescription,
                                         String comments, boolean escalation, String toId,
                                         String ccLoginId) throws Exception {
        return writeEmailRecordForAm(session, amRecord, templateDescription, comments, escalation, toId, ccLoginId, false);
    }
    public boolean writeEmailRecordForAm(Session session, AmRecord amRecord, String templateDescription,
                                         String comments, boolean escalation, String toId,
                                         String ccLoginId, boolean dontSendToAssignedUserIfNotAdded) throws Exception {
        boolean result = false;
        if (amRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default AM Escalation Template": "Default AM Notification Template";
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(amRecord.getBusinessUnit());
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, amRecord.getBusinessUnit(), "CRONS", "EMAIL",
                    "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "AM", businessUnitList);
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(amRecord.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("AM");
                notificationTemplate.setSubject(escalation ? "AM Escalation" : "AM Notification");
                notificationTemplate.setDescription("Template Not Found");
            }

            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            if (StringUtils.isBlank(toId)) {
                toId = amRecord.getAssignedTo();
            }
            String rtype = "U";
            if (TipUtils.isApprovalGroup(toId)) {
                approvalGroupLogins(session, toId, amRecord.getBusinessUnit(), primaryLogins, ccLogins, emailByLogin,
                        nameByLogin, 0, false);
            } else {
                if (StringUtils.isNotBlank(toId)) {
                    AcIds acIds = businessUnitDAO.getAcIds(session, toId);
                    if (acIds != null && "T".equals(acIds.getReceiveAmEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                        primaryLogins.add(toId);
                        emailByLogin.put(toId, acIds.getEmail());
                        String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                        nameByLogin.put(toId, fullName);
                        if (escalation && !updateCCForEscalation(session, ccLogins, amRecord.getAssignedTo(), toId,
                                amRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.AM)) {
                            return true;
                        }
                    }
                }
            }

            if (StringUtils.isNotBlank(toId) && !toId.equals(amRecord.getAssignedTo()) && !escalation && !dontSendToAssignedUserIfNotAdded) {
                toId = amRecord.getAssignedTo();
                if (TipUtils.isApprovalGroup(toId)) {
                    approvalGroupLogins(session, toId, amRecord.getBusinessUnit(), primaryLogins, ccLogins,
                            emailByLogin, nameByLogin, 0, false);
                } else {
                    if (StringUtils.isNotBlank(toId)) {
                        AcIds acIds = businessUnitDAO.getAcIds(session, toId);
                        if (acIds != null && "T".equals(acIds.getReceiveAmEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                            primaryLogins.add(toId);
                            emailByLogin.put(toId, acIds.getEmail());
                            String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(),
                                    acIds.getLastname());
                            nameByLogin.put(toId, fullName);
                        }
                    }
                }
            }

//            getNcSubscriptions(amRecord.getAmsn(), amRecord.getBusinessUnit(), ccLogins, emailByLogin, nameByLogin);

            if (StringUtils.isNotEmpty(ccLoginId)) {
                if (TipUtils.isApprovalGroup(ccLoginId)) {
                    approvalGroupLogins(session, ccLoginId, amRecord.getBusinessUnit(), primaryLogins, ccLogins,
                            emailByLogin, nameByLogin, 0, true);
                } else {
                    AcIds acIds = businessUnitDAO.getAcIds(session, ccLoginId);
                    if (acIds != null && "T".equals(acIds.getReceiveAmEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                        ccLogins.add(ccLoginId);
                        emailByLogin.put(ccLoginId, acIds.getEmail());
                        String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                        nameByLogin.put(ccLoginId, fullName);
                    }
                }
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }
            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

//            if (primaryLogins.isEmpty() && !ccLogins.isEmpty()) {
//                primaryLogins.addAll(ccLogins);
//                ccLogins.removeAll(ccLogins);
//            }

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            if (!primaryLogins.isEmpty()) {

                // String formattedWhoResp = formatWhoResp(primaryLogins, emailByLogin, nameByLogin);
                populateTemplateFieldsForAM(notificationTemplate, amRecord, comments, emailOptions);

                //removing inactive logins from primary logins
                processInactiveLoginsForShowingLog("AM", primaryLogins, true, escalation, amRecord.getBusinessUnit(), amRecord.getAssignedTo(), rtype, notificationTemplate, emailByLogin);
                if (primaryLogins.isEmpty()) {
                    return true;
                }

                //removing inactive logins from cc logins
                processInactiveLoginsForShowingLog("AM", ccLogins, false, escalation, amRecord.getBusinessUnit(), amRecord.getAssignedTo(), rtype, notificationTemplate, emailByLogin);


                String sep = System.lineSeparator();
                String primlog = StringHelper.getConcatenatedString(new ArrayList<String>(primaryLogins), sep);
                if (primlog.length() > 200) {
                    primlog = primlog.substring(0, 197) + "...";
                }
                String cclog = StringHelper.getConcatenatedString(new ArrayList<String>(ccLogins), sep);
                if (cclog.length() > 1000) {
                    cclog = cclog.substring(0, 997) + "...";
                }

                List<String> toEmails = primaryLogins.stream().map(e -> emailByLogin.get(e)).collect(
                        Collectors.toList());
                List<String> ccEmails = ccLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
                final int limit = 255;
                StringBuilder sb1 = new StringBuilder(limit);
                StringBuilder sb2 = new StringBuilder(limit);
                boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

                String toEmails1 = sb1.toString();
                String toEmails2 = sb2.toString();

                sb1.setLength(0);
                sb2.setLength(0);
                boolean allFitCc = buildEmailStrings(ccEmails, sb1, sb2, limit);

                String ccEmails1 = sb1.toString();
                String ccEmails2 = sb2.toString();

                Date today = dateUtils.getCurrentUTCDate();

                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, isNullorEmpty(toId) ? "": toId, rtype,
                        primlog, cclog, toEmails1, toEmails2, ccEmails1, ccEmails2, today, escalation);

                sendEmailAndInsertLogEmail(session, emailMsg, today,
                        getEmailErrorTextHeader(templateDescription, "Audit Management",
                                Long.toString(amRecord.getAmsn()), isNullorEmpty(toId) ? "": toId),
                        getEmailSuccessfulMessage(templateDescription, "Audit Management",
                                Long.toString(amRecord.getAmsn()), isNullorEmpty(toId) ? "": toId), emailOptions);

                result = allFit && allFitCc;
            }
        }
        return result;
    }

    public void populateTemplateFieldsForAM(GNotificationTemplate template, AmRecord amRecord, String comments,
                                            TEmailOptions emailOptions) {
        template.setContentText(
                populateFieldsForAM(template.getContentText(), amRecord, false, comments, emailOptions));
        template.setSubject(populateFieldsForAM(template.getSubject(), amRecord, true, comments, emailOptions));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateFieldsForAM(String text, AmRecord amRecord, boolean forSubject, String comments,
                                      TEmailOptions emailOptions) {
        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=/app/auditprocess/auditidentification" +
                        "&amsn=<amsn>&businessUnit=<businessUnit> ";

                recordLink = recordLink.replace("<baseUrl>", sanitizeRecordLink(emailOptions.smtpHttpEmailOverrideServer));
                recordLink = recordLink.replace("<amsn>", String.valueOf(amRecord.getAmsn()));
                recordLink = recordLink.replace("<businessUnit>", amRecord.getBusinessUnit());
                text = populateRecordLink(text, recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields("Audit Type"), amRecord.getAuditType());
        text = text.replace(generateKeyForFields("Date Due"),
                sanitizeString(getDateString(amRecord.getScheduledDate())));
        text = text.replace(generateKeyForFields("Assigned To"), sanitizeString(amRecord.getAssignedTo()));
        text = text.replace(generateKeyForFields("To Be Audited"), sanitizeString(amRecord.getToBeAudited()));
        text = text.replace(generateKeyForFields("Supplier Name"), sanitizeString(amRecord.getSupplierName()));
        text = text.replace(generateKeyForFields("Project"), sanitizeString(amRecord.getProject()));
        text = text.replace(generateKeyForFields("Customer"), sanitizeString(amRecord.getCustomerName()));
        text = text.replace(generateKeyForFields("FRACAS Identifier"), sanitizeString(amRecord.getFracasIdentifier()));
        text = text.replace(generateKeyForFields("Audit Status"), sanitizeString(amRecord.getAuditStatus()));
        text = text.replace(generateKeyForFields("Sequence Number"), sanitizeString(Long.toString(amRecord.getAmsn())));
        text = text.replace(generateKeyForFields("Audit Due Date"),
                sanitizeString(getDateString(amRecord.getScheduledDate())));
        text = text.replace(generateKeyForFields("Summary"), sanitizeString(amRecord.getSummary()));
        text = text.replace(generateKeyForFields("ASSIGNED_TO.FIRSTNAME_LASTNAME_EMAIL"),
                getLoginIdDetailsString(amRecord.getAssignedTo()));
        text = text.replace(generateKeyForFields("AM_RECORD.WHO_MODIFIED"), sanitizeString(amRecord.getWhoModified()));
        text = text.replace(generateKeyForFields("WHO_MODIFIED.FIRSTNAME_LASTNAME_EMAIL"),
                getLoginIdDetailsString(amRecord.getWhoModified()));
        text = text.replace(generateKeyForFields("AM_RECORD.DATE_MODIFIED"), getDateString(amRecord.getDateModified()));
        if (isNullorEmpty(comments)) {
            text = text.replace(generateKeyForFields("WITH_COMMENTS"), "without comment");
        } else {
            text = text.replace(generateKeyForFields("WITH_COMMENTS"), "with comment: " + comments);
        }
        return text;
    }

    public EmailResponseDTO writeEmailRecordForGt(GtMaster record, GtPreventMaintenance pmRecord, String escLoginid,
                                                  String templateDescription, String comments, boolean escalation,
                                                  boolean sendToSupervisor,
                                                  List<String> ccLoginIdList) throws Exception {
        Boolean response = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        String toId = "";
        if (sendToSupervisor) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(escLoginid, record.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = record.getStatusCodeLogin();
        }
        if (!isNullorEmpty(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(record.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                response = false;
                showErrorLogForInactiveApprovalGroups("GT", toId, escalation, record.getBusinessUnit(), record.getWhoModified(), "G");
            } else {
                response = writeEmailRecordForGt(record, pmRecord, templateDescription, comments, escalation, toId,
                        ccLoginIdList);
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
            emailResponse.setSentSuccess(true);
        }
        acIds = businessUnitDAO.getAcIds(toId);
        if (response) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(response);
        }
        return emailResponse;
    }

    public boolean writeEmailRecordForGt(GtMaster record, GtPreventMaintenance pmRecord, String templateDescription,
                          String comments, boolean escalation, String toId,
                          List<String> ccLoginIdList) throws Exception {
        return writeEmailRecordForGt(record, pmRecord, templateDescription, comments, escalation, toId,
                ccLoginIdList, null);
    }

    @Transactional
    public boolean writeEmailRecordForGt(GtMaster record, GtPreventMaintenance pmRecord, String templateDescription,
                                         String comments, boolean escalation, String toId,
                                         List<String> ccLoginIdList, String customerNumber) throws Exception {
        boolean res = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(ccLoginIdList == null) {
                ccLoginIdList = new ArrayList<>();
            }

            res = writeEmailRecordForGt(session, record, pmRecord, templateDescription, comments, escalation, toId,
                    ccLoginIdList, customerNumber);

            tx.commit();
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return res;
    }

    public boolean writeEmailRecordForGt(Session session, GtMaster record, GtPreventMaintenance pmRecord,
                                         String templateDescription, String comments, boolean escalation, String toId,
                                         List<String> ccLoginIdList, String customerNumber) throws Exception {
        boolean result = false;
        if (record != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default GT Escalation Template" : "Default NC Notification " +
                 "Template";
            }
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(record.getBusinessUnit());
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, record.getBusinessUnit(), "CRONS", "EMAIL",
                    "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "GT", businessUnitList);
            if (notificationTemplateDb == null) {
                templateDescription = escalation ? "Default GT Escalation Template" : "Default GT Notification " +
                 "Template";
                notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session, templateDescription,
                        "GT", businessUnitList);
            }
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(record.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("GT");
                notificationTemplate.setSubject(escalation ? "GT Escalation" : "GT Notification");
                notificationTemplate.setDescription("Template Not Found");
            }
            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            if (StringUtils.isEmpty(toId)) {
                toId = record.getStatusCodeLogin();
            }
            String rtype = "U";
            AcIds acIds = businessUnitDAO.getAcIds(session, toId);
            if (acIds != null && "T".equals(acIds.getReceiveGtEmail()) && StringUtils.isNotEmpty(acIds.getEmail())) {
                primaryLogins.add(toId);
                emailByLogin.put(toId, acIds.getEmail());
                String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                nameByLogin.put(toId, fullName);
                if (escalation && !updateCCForEscalation(session, ccLogins, record.getStatusCodeLogin(), toId,
                        record.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.GT)) {
                    return true;
                }
            }

            if (!toId.equals(record.getStatusCodeLogin()) && !escalation) {
                toId = record.getStatusCodeLogin();
                AcIds toIdAcIds = businessUnitDAO.getAcIds(session, toId);
                if (toIdAcIds != null && "T".equals(toIdAcIds.getReceiveGtEmail()) && StringUtils.isNotEmpty(toIdAcIds.getEmail())) {
                    primaryLogins.add(toId);
                    emailByLogin.put(toId, toIdAcIds.getEmail());
                    String fullName = StringHelper.getConcatenatedString(toIdAcIds.getFirstname(),
                            toIdAcIds.getLastname());
                    nameByLogin.put(toId, fullName);
                }
            }


            for (String ccLoginId : ccLoginIdList) {
                if (StringUtils.isNotEmpty(ccLoginId)) {
                    AcIds ccLoginIdAcId = businessUnitDAO.getAcIds(session, ccLoginId);
                    if (ccLoginIdAcId != null && "T".equals(ccLoginIdAcId.getReceiveGtEmail()) && StringUtils.isNotEmpty(ccLoginIdAcId.getEmail())) {
                        ccLogins.add(ccLoginId);
                        emailByLogin.put(ccLoginId, ccLoginIdAcId.getEmail());
                        String fullName = StringHelper.getConcatenatedString(ccLoginIdAcId.getFirstname(),
                                ccLoginIdAcId.getLastname());
                        nameByLogin.put(ccLoginId, fullName);
                    }
                }
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }
            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

//            if (primaryLogins.isEmpty() && !ccLogins.isEmpty()) {
//                primaryLogins.addAll(ccLogins);
//                ccLogins.removeAll(ccLogins);
//            }

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            if (!primaryLogins.isEmpty()) {

//                String formattedWhoResp = formatWhoResp(primaryLogins, emailByLogin, nameByLogin);
                populateTemplateFieldsForGT(notificationTemplate, record, pmRecord, emailOptions, customerNumber);

                //removing inactive logins from primary logins
                processInactiveLoginsForShowingLog("GT", primaryLogins, true, escalation, record.getBusinessUnit(), record.getWhoModified(), rtype, notificationTemplate, emailByLogin);
                if (primaryLogins.isEmpty()) {
                    return true;
                }

                //removing inactive logins from cc logins
                processInactiveLoginsForShowingLog("GT", ccLogins, false, escalation, record.getBusinessUnit(), record.getWhoModified(), rtype, notificationTemplate, emailByLogin);


                String sep = System.lineSeparator();
                String primlog = StringHelper.getConcatenatedString(new ArrayList<String>(primaryLogins), sep);
                if (primlog.length() > 200) {
                    primlog = primlog.substring(0, 197) + "...";
                }
                String cclog = StringHelper.getConcatenatedString(new ArrayList<String>(ccLogins), sep);
                if (cclog.length() > 1000) {
                    cclog = cclog.substring(0, 997) + "...";
                }

                List<String> toEmails = primaryLogins.stream().map(e -> emailByLogin.get(e)).collect(
                        Collectors.toList());
                List<String> ccEmails = ccLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
                final int limit = 255;
                StringBuilder sb1 = new StringBuilder(limit);
                StringBuilder sb2 = new StringBuilder(limit);
                boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

                String toEmails1 = sb1.toString();
                String toEmails2 = sb2.toString();

                sb1.setLength(0);
                sb2.setLength(0);
                boolean allFitCc = buildEmailStrings(ccEmails, sb1, sb2, limit);

                String ccEmails1 = sb1.toString();
                String ccEmails2 = sb2.toString();

                Date today = dateUtils.getCurrentUTCDate();

                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, record.getStatusCodeLogin(), rtype,
                        primlog, cclog, toEmails1, toEmails2, ccEmails1, ccEmails2, today, escalation);

                sendEmailAndInsertLogEmail(session, emailMsg, today,
                        getGTEmailErrorTextHeader(record, templateDescription),
                        getGTEmailSuccessfulMessage(record, templateDescription), emailOptions);

                result = allFit && allFitCc;
            }
        }
        return result;
    }

    private void populateTemplateFieldsForGT(GNotificationTemplate template, GtMaster record,
                                             GtPreventMaintenance pmRecord, TEmailOptions emailOptions, String customerNumber) {
        if (template != null) {
            template.setContentText(populateFieldsForGT(template.getContentText(), record, pmRecord, customerNumber, false));
            template.setSubject(populateFieldsForGT(template.getSubject(), record, pmRecord, customerNumber, true));
            // to handle default notifications
            if ("SMTP_USERNAME".equals(template.getFromEmail())) {
                template.setFromEmail(emailOptions.smtpUserName);
            }
        }
    }

    private String populateFieldsForGT(String text, GtMaster record, GtPreventMaintenance pmRecord, String customerNumber, boolean forSubject) {

        text = text.replace(generateKeyForFields(forSubject, "ASSET_NUMBER"),
                                record.getToolNum() + " " + (isNull(record.getToolNumDesc()) ? "" : record.getToolNumDesc()));
        text = text.replace(generateKeyForFields(forSubject, "GT_TYPE"), record.getGtype());
        text = text.replace(generateKeyForFields(forSubject, "STOCK_ROOM"), record.getStockRoom());
        text = text.replace(generateKeyForFields(forSubject, "MODEL_NUMBER"), record.getModelNum() == null ? "N/A" : record.getModelNum());
        text = text.replace(generateKeyForFields(forSubject, "PART_NUMBER"), record.getPartNumber() == null ? "N/A" : record.getPartNumber());
        text = text.replace(generateKeyForFields(forSubject, "MANUFACTURER_SERIAL_NUMBER"),
                                    record.getManufacturerSn() == null ? "N/A" : record.getManufacturerSn());
        text = text.replace(generateKeyForFields(forSubject, "CALIBRATION_DUE_DATE"), sanitizeString(getDateString(record.getCalDueDate())));
        text = text.replace(generateKeyForFields(forSubject, "TRANSACTION_DUE_DATE"),
                sanitizeString(getDateString(record.getDueDate())));
        if (pmRecord != null) {
            text = text.replace(generateKeyForFields(forSubject, "PM_DUE_DATE"),
                    sanitizeString(getDateString(pmRecord.getPmDueDate())));
        } else {
            text = text.replace(generateKeyForFields(forSubject, "PM_DUE_DATE"), sanitizeString("N/A"));
        }

        text = text.replace(generateKeyForFields(forSubject, "BUSINESS_UNIT"), record.getBusinessUnit());

        if (text.contains(generateKeyForFields(forSubject, "CHECKED_OUT_BY"))) {
            text = text.replace(generateKeyForFields(forSubject, "CHECKED_OUT_BY"), record.getStatusCodeLogin());
        }

        if (text.contains(generateKeyForFields(forSubject, "CHECKED_OUT_BY.FIRSTNAME_LASTNAME_EMAIL"))) {
            text = text.replace(generateKeyForFields(forSubject, "CHECKED_OUT_BY.FIRSTNAME_LASTNAME_EMAIL"),
                    getLoginIdDetailsString(record.getStatusCodeLogin()));
        }

        if (text.contains(generateKeyForFields(forSubject, "CUSTOMER_NUMBER"))) {
            text = text.replace(generateKeyForFields(forSubject, "CUSTOMER_NUMBER"),
                    (customerNumber == null ? "N/A" : customerNumber));
        }
        text = text.replace(generateKeyForFields(forSubject, "LOCATION_CODE"),
                record.getLocationCode() != null ? record.getLocationCode() :  "N/A");

        return text;
    }

    public String getGTEmailSuccessfulMessage(GtMaster record, String templateDescription) {
        String msg = "Successfully Sent <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> " +
         "Notification Template <NT>";
        msg = msg.replace("<RT>", "GT");
        msg = msg.replace("<RN>", record.getToolNum());
        msg = msg.replace("<USER>", record.getStatusCodeLogin());
        msg = msg.replace("<NT>", templateDescription);
        return msg;
    }

    public String getGTEmailErrorTextHeader(GtMaster record, String templateDescription) {
        String errorMsg = "Error Processing <RT> Warning Notification for <RT>: <RN>, to user <USER> using the <RT> " +
         "Notification Template <NT>\n" + "\n";
        errorMsg = errorMsg.replace("<RT>", "GT");
        errorMsg = errorMsg.replace("<RN>", record.getToolNum());
        errorMsg = errorMsg.replace("<USER>", record.getStatusCodeLogin());
        errorMsg = errorMsg.replace("<NT>", templateDescription);
        return errorMsg;
    }

    @Transactional
    public EmailResponseDTO sendEmailWhileAddedOrRemovedLowerLevelData(SnUpperLevel oldSnUpperLevel,
                                                                       List<LowerLevelResponseDTO> deletedLowerLevelConfigurations,
                                                                       List<LowerConfigurationDTO> addedLowerLevelConfigurations,
                                                                       List<String> businessUnits,
                                                                       SnSetupDTO snSetup) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Boolean emailSendSuccess = false;
        AcIds lastSuccessfulEmailReceiver = null;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        String templateDescription = snSetup.getNotifyTemplate() == null ? "Default" : snSetup.getNotifyTemplate();

        TEmailOptions emailOptions = getEmailOptions(session, oldSnUpperLevel.getBusinessUnit());

        GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                templateDescription, "SN", businessUnits);
        GNotificationTemplate notificationTemplate = new GNotificationTemplate();
        if (notificationTemplateDb != null) {
            BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
        } else {
            notificationTemplate = null;
        }

        Map<String, String> emailByLogin = new HashMap<>();
        Map<String, String> nameByLogin = new HashMap<>();
        Set<String> primaryLogins = new HashSet<>();
        String userLoginId = "";
        String userBusinessUnit = "";
        try {
            userLoginId = userInfo.getLoginId();
            userBusinessUnit = userInfo.getBusinessUnit();
        } catch(BeanCreationException ex) {
            userLoginId = EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
            userBusinessUnit = oldSnUpperLevel.getBusinessUnit();
        }
        AcIdsBum currentUser = accessControlDAO.getAcIdsBumByLoginIdAndBusinessUnit(userLoginId,
                userBusinessUnit);
        lastSuccessfulEmailReceiver = getEmailReeceiver(oldSnUpperLevel, businessUnits, emailByLogin, nameByLogin,
                primaryLogins, currentUser);
        String rtype = "U";

        if (!primaryLogins.isEmpty()) {
            SNLowerLevelUpdateEmailDTO record = new SNLowerLevelUpdateEmailDTO(oldSnUpperLevel,
                    deletedLowerLevelConfigurations, addedLowerLevelConfigurations, emailOptions, businessUnits);
            populateTemplateFieldsForSNLowerLevelUpdateEmail(notificationTemplate, record, "");

            String sep = System.lineSeparator();
            String primlog = StringHelper.getConcatenatedString(new ArrayList<>(primaryLogins), sep);
            if (primlog.length() > 200) {
                primlog = primlog.substring(0, 197) + "...";
            }

            List<String> toEmails = primaryLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
            final int limit = 255;
            StringBuilder sb1 = new StringBuilder(limit);
            StringBuilder sb2 = new StringBuilder(limit);
            boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

            String toEmails1 = sb1.toString();
            String toEmails2 = sb2.toString();
            Date today = dateUtils.getCurrentUTCDate();
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, currentUser.getSupervisor(), rtype, primlog,
                    "", toEmails1, toEmails2, "", "", today, false);

            sendEmailAndInsertLogEmail(session, emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Traceable Configuration Lower Level Update",
                            Long.toString(oldSnUpperLevel.getUlsn()), currentUser.getSupervisor()),
                    getEmailSuccessfulMessage(templateDescription, "Traceable Configuration Lower Level Update",
                            Long.toString(oldSnUpperLevel.getUlsn()), currentUser.getSupervisor()), emailOptions);

            emailSendSuccess = allFit;

        }
        emailResponse.setLastSuccessfulSentId(lastSuccessfulEmailReceiver);
        emailResponse.setSentSuccess(emailSendSuccess);
        return emailResponse;
    }

    private void populateTemplateFieldsForSNLowerLevelUpdateEmail(GNotificationTemplate template,
                                                                  SNLowerLevelUpdateEmailDTO llUpdateRecord,
                                                                  String comments) {
        template.setContentText(
                populateTemplateFieldsForSNLowerLevelUpdateEmail(template.getContentText(), llUpdateRecord, false,
                        comments));
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(llUpdateRecord.getEmailOptions().smtpUserName);
        }
    }

    private String populateTemplateFieldsForSNLowerLevelUpdateEmail(String text,
                                                                    SNLowerLevelUpdateEmailDTO llUpdateRecord,
                                                                    boolean forSubject, String comments) {
        comments = sanitizeString(comments);
        if (!forSubject) {
            text = text.replace(generateKeyForFields("Upper Level"), formatUpperLevelSerialnumberData(llUpdateRecord));
            text = text.replace(generateKeyForFields("Added Data"), sanitizeString(
                    formatLowerConfigurationList(llUpdateRecord.getAddedLowerLevelConfigurations(),
                            llUpdateRecord.getBusinessUnits())));
            text = text.replace(generateKeyForFields("Removed Data"), sanitizeString(
                    formatLowerLevelResponseList(llUpdateRecord.getDeletedLowerLevelConfigurations(),
                            llUpdateRecord.getBusinessUnits())));
            text = text.replace(generateKeyForFields("Sysdate"), LocalDateTime.now().toString());
            text = text.replace(generateKeyForFields("Current User"), userInfo.getLoginId());
        }
        return text;
    }

    public String formatUpperLevelSerialnumberData(SNLowerLevelUpdateEmailDTO llUpdateRecord) {
        String upperLevelData = llUpdateRecord.getCurrentSnUpperLevel().getUlPartNumber();
        GItemMaster upperLevelItemMaster = itemDAO.getItemMaster(
                llUpdateRecord.getCurrentSnUpperLevel().getUlPartNumber(), llUpdateRecord.getBusinessUnits());
        if (upperLevelItemMaster != null && !isNullorEmpty(upperLevelItemMaster.getPartDesc())) {
            upperLevelData += " - " + upperLevelItemMaster.getPartDesc() + " (Part and P-Desc)<br>";
        } else {
            upperLevelData += "<br>";
        }
        if (llUpdateRecord.getCurrentSnUpperLevel().getUlsn() > 0L) {
            upperLevelData += llUpdateRecord.getCurrentSnUpperLevel().getUlsn();
        }
        if (!isNullorEmpty(llUpdateRecord.getCurrentSnUpperLevel().getUlLotCode())) {
            if (llUpdateRecord.getCurrentSnUpperLevel().getUlsn() > 0L) {
                upperLevelData += " - ";
            }
            upperLevelData += llUpdateRecord.getCurrentSnUpperLevel().getUlLotCode() + " (Traceability: SN, Lot Code " +
             "or both)<br>";
        } else {
            upperLevelData += " (Traceability: SN, Lot Code or both)<br>";
        }
        if (!isNullorEmpty(llUpdateRecord.getCurrentSnUpperLevel().getWorkOrder())) {
            upperLevelData += llUpdateRecord.getCurrentSnUpperLevel().getWorkOrder() + "  (Work order)<br>";
        } else {
            upperLevelData += "<br>";
        }

        return upperLevelData;
    }

    public String formatLowerLevelResponseList(List<LowerLevelResponseDTO> lowerLevelReesponseList,
                                               List<String> businessUnits) {
        String lowerLevelReesponseListStringified = "";
        if (lowerLevelReesponseList.size() > 0) {
            for (LowerLevelResponseDTO item : lowerLevelReesponseList) {
                GItemMaster itemMaster = itemDAO.getItemMaster(item.getLlPartNumber(), businessUnits);
                lowerLevelReesponseListStringified += item.getLlPartNumber();
                if (itemMaster != null && !isNullorEmpty(item.getPartDesc())) {
                    lowerLevelReesponseListStringified += " - " + itemMaster.getPartDesc() + "<br>";
                } else {
                    lowerLevelReesponseListStringified += "<br>";
                }
            }
        } else {
            lowerLevelReesponseListStringified = "None";
        }
        return lowerLevelReesponseListStringified;
    }

    public String formatLowerConfigurationList(List<LowerConfigurationDTO> lowerConfigurationList,
                                               List<String> businessUnits) {
        String lowerConfigurationStringified = "";
        if (lowerConfigurationList.size() > 0) {
            for (LowerConfigurationDTO item : lowerConfigurationList) {
                GItemMaster itemMaster = itemDAO.getItemMaster(item.getLlPartNumber(), businessUnits);
                lowerConfigurationStringified += item.getLlPartNumber();
                if (itemMaster != null && !isNullorEmpty(item.getPartDesc())) {
                    lowerConfigurationStringified += " - " + itemMaster.getPartDesc() + "<br>";
                } else {
                    lowerConfigurationStringified += "<br>";
                }
            }
        } else {
            lowerConfigurationStringified = "None";
        }
        return lowerConfigurationStringified;
    }

    public AcIds getEmailReeceiver(SnUpperLevel oldSnUpperLevel, List<String> businessUnits,
                                   Map<String, String> emailByLogin, Map<String, String> nameByLogin,
                                   Set<String> primaryLogins, AcIdsBum currentUser) {
        GItemMaster upperLevelItemMaster = itemDAO.getItemMaster(oldSnUpperLevel.getUlPartNumber(), businessUnits);
        AcIds lastSuccessfulEmailReceiver = null;
        if (!isNullorEmpty(currentUser.getSupervisor())) {
            AcIds supervisor = accessControlDAO.getLoginId(currentUser.getSupervisor());
            primaryLogins.add(supervisor.getLoginid());
            String fullName = StringHelper.getConcatenatedString(supervisor.getFirstname(), supervisor.getLastname());
            nameByLogin.put(supervisor.getLoginid(), fullName);
            emailByLogin.put(supervisor.getLoginid(), supervisor.getEmail());
            lastSuccessfulEmailReceiver = supervisor;
        }

        if (!isNullorEmpty(upperLevelItemMaster.getPartPlanner())) {
            AcIdAssociation acIdAssociation = accessControlDAO.getLoginAssociation(upperLevelItemMaster.getPartPlanner(), "PLANNER");
            if(acIdAssociation != null){
                AcIds planner = accessControlDAO.getLoginId(acIdAssociation.getLoginid());
                if(planner != null){
                    primaryLogins.add(planner.getLoginid());
                    String fullName = StringHelper.getConcatenatedString(planner.getFirstname(), planner.getLastname());
                    nameByLogin.put(planner.getLoginid(), fullName);
                    emailByLogin.put(planner.getLoginid(), planner.getEmail());
                    lastSuccessfulEmailReceiver = planner;
                }
            }
        }
        return lastSuccessfulEmailReceiver;
    }

    public Boolean writeEmailRecordForIntWoRoute(GWorkOrders gWorkOrders, GItemMaster itemMaster,
                                                 String templateDescription, AgentInfoDTO agentInfo,
                                                 AcIds acIds) throws Exception {
        Boolean response = false;

        String userLogin = "";
        try {
            userLogin = userInfo.getLoginId();
        } catch (Exception e) {
            // will arrive here if coming from cron job, as there is no userInfo object
        }

        if (!userLogin.equals(acIds.getLoginid())) {
            agentInfo = interfaceDAO.getAgentInfo(gWorkOrders.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }

            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(gWorkOrders.getBusinessUnit());
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(
                    templateDescription, "INT_WO_ROUTE", businessUnitList);
            notificationTemplate.setContentText(
                    populateFieldsForIntWoRoute(notificationTemplate.getContentText(), gWorkOrders, itemMaster,
                            emailOptions));
            Date today = dateUtils.getCurrentUTCDate();
            List<String> toEmails = new ArrayList<>();
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, false);
            emailMsg.setMessageType("SFE");
            Future<Boolean> emailSendingFuture = sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Interface Work Order Routing Sub",
                            gWorkOrders.getWorkOrder(), acIds.getLoginid()),
                    getEmailSuccessfulMessage(templateDescription, "Interface Work Order Routing Sub",
                            gWorkOrders.getWorkOrder(), acIds.getLoginid()), emailOptions);
            response = emailSendingFuture.get();
        }
        return response;
    }

    public String populateFieldsForIntWoRoute(String text, GWorkOrders gWorkOrders, GItemMaster itemMaster,
                                              TEmailOptions emailOptions) {
        text = text.replace(generateKeyForFields("Work Order"), sanitizeString(gWorkOrders.getWorkOrder()));
        text = text.replace(generateKeyForFields("Part Number"), itemMaster.getPartNumber());
        text = text.replace(generateKeyForFields("Part Revision"), sanitizeString(itemMaster.getPartRevision()));
        // TFS-2506384: Changed key from "MRP Revision" to "Routing Revision"
        text = text.replace(generateKeyForFields("Routing Revision"), gWorkOrders.getRoutingRevision());
        text = text.replace(generateKeyForFields("Alternate"),
                gWorkOrders.getAlternate() != null ? gWorkOrders.getAlternate() : "NULL");
//        text = text.replace(generateKeyForFields("Date Released"), sanitizeString(getDateString(itemMaster.));
        return text;
    }

    public void writeEmailForDashboardTrendWarning(long notificationTemplatePk, String trendName, Long value,
                                                   Long trendLimit, String loginId, String businessUnit) {
        GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplateByPk(notificationTemplatePk);

        try {
            AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(businessUnit, "CRONS", "EMAIL", "CRONS");
            TEmailOptions emailOptions = new TEmailOptions();
            if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
                emailOptions = agentInfo.getAgentOptions().tEmailOptions;
            }
            AcIds acIds = businessUnitDAO.getAcIds(loginId);
            if (!isNull(acIds)) {
                List<String> toEmails = new ArrayList<>();
                toEmails.add(acIds.getEmail());

                Date today = dateUtils.getCurrentUTCDate();
                String emailContent = populateFieldsForDashboard(notificationTemplate.getContentText(), trendName, value,
                        trendLimit);
                String subject = populateFieldsForDashboard(notificationTemplate.getSubject(), trendName, value,
                        trendLimit);
                notificationTemplate.setContentText(emailContent);
                notificationTemplate.setSubject(subject);

                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, false);

                sendEmailAndInsertLogEmail(emailMsg, today,
                        getEmailErrorTextHeader(notificationTemplate.getDescription(), "Dashboard", trendName,
                                loginId),
                        getEmailSuccessfulMessage(notificationTemplate.getDescription(), "Dashboard", trendName,
                                loginId), emailOptions);

            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private String populateFieldsForDashboard(String text, String trendName, Long value, Long trendLimit) {
        text = text.replace("<Trend Name>", trendName);
        text = text.replace("<Limit>", trendLimit.toString());
        text = text.replace("<Value>", value.toString());
        text = text.replace(generateKeyForFields("Trend Name"), trendName);
        text = text.replace(generateKeyForFields("Limit"), trendLimit.toString());
        text = text.replace(generateKeyForFields("Value"), value.toString());
        return text;
    }

    @Transactional
    public EmailResponseDTO writeEmailRecordForApqEscalation(ApqRecord apqRecord, String templateDescription, String comments,
                                                             boolean isTaskAssignee, ApqTaskPlan taskPlanRecord) throws Exception {

        boolean isEmailSent = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        String toId = "";
        String lastEscLoginid = (isTaskAssignee) ? taskPlanRecord.getLastEscLoginid() : apqRecord.getLastEscLoginid();

        if (!isNullorEmpty(lastEscLoginid)) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(lastEscLoginid, apqRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = (isTaskAssignee) ? taskPlanRecord.getAssignTo() : apqRecord.getApqWhoResp();
        }

        Session session = sessionFactory.getCurrentSession();
        if (!isNullorEmpty(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(apqRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                isEmailSent = false;
                showErrorLogForInactiveApprovalGroups("APQ", toId, true, apqRecord.getBusinessUnit(), apqRecord.getApqWhoResp(), "G");
            } else {
                isEmailSent = writeEmailRecordForApq(session, apqRecord, templateDescription, comments, toId, null, true, isTaskAssignee, taskPlanRecord, false).getLeft();
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
        }
        if(!isNullorEmpty(toId) && !TipUtils.isApprovalGroup(toId)) {
            acIds = businessUnitDAO.getAcIds(session, toId);
        }
        if (isEmailSent) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(true);
        }

        return emailResponse;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForApq(ApqRecord apqRecord, String templateDescription, String comments,
                                                            String toId, String ccLoginId, boolean escalation,
                                                            boolean isTaskAssignee, ApqTaskPlan taskPlanRecord, boolean forApprovals) {
        Pair<Boolean,Set<String>> res = new Pair<>(false, new HashSet<>());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForApq(session, apqRecord, templateDescription, comments,
                    toId, ccLoginId, escalation,
                    isTaskAssignee, taskPlanRecord, forApprovals);

            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            e.printStackTrace();
        } finally {
            session.close();
        }
        return res;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForCm(CmRecord cmRecord, String templateDescription, String comments,
                                                           String toId, String ccLoginId, boolean escalation,
                                                           boolean isTaskAssignee, CmTaskPlan taskPlanRecord, boolean forApprovals) throws  Exception {
        Pair<Boolean,Set<String>> res = new Pair<>(false, new HashSet<>());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForCm(session, cmRecord, templateDescription, comments,
                    toId, ccLoginId, escalation,
                    isTaskAssignee, taskPlanRecord, forApprovals);

            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            e.printStackTrace();
            throw e;
        } finally {
            session.close();
        }
        return res;
    }

    public boolean sendCmSubscriptionEmailsWhileProcessing(CmRecord cmRecord,
                                                            String comments, String changedToStatus,
                                                            Set<String> ignoreLoginIds) {
        boolean result;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(cmRecord.getBusinessUnit());
            String templateDescription = "Default CM Notification Template";
            GNotificationTemplate subscriberNotificationTemplate = new GNotificationTemplate();
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "CM", businessUnitList);
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, subscriberNotificationTemplate);
            }

            subscriberNotificationTemplate.setSubject("You have Subscribed to CM Document " + cmRecord.getCmnumber() + " and the Status has Changed to " + changedToStatus);
            Set<String> subscriberLogins = new HashSet<>();
            Map<String, String> subscriberEmailByLogin = new HashMap<>();
            getCmSubscriptions(session, cmRecord.getCmsn(), cmRecord.getBusinessUnit(), subscriberLogins,
                    subscriberEmailByLogin);
            if (ignoreLoginIds != null && !ignoreLoginIds.isEmpty()) {
                subscriberLogins.removeAll(ignoreLoginIds);
            }
            result = sendCmEmail(session, subscriberNotificationTemplate, templateDescription, false, cmRecord,
                    this.getEmailOptions(session, cmRecord.getBusinessUnit()), "U", comments, subscriberLogins,
                    new HashSet<>(), subscriberEmailByLogin, null, false);
            tx.commit();
        } catch (Exception ex) {
            if(tx != null) {
                tx.rollback();
            }
            result = false;
        } finally {
            session.close();
        }
        return result;
    }

    private void getCmSubscriptions(Session session, long cmsn, String bu, Set<String> subLogins, Map<String, String> emailByLogin) {
        List<CmSubscriptionInfoDTO> subscriptions = subscriptionDAO.getCmSubscriptionListByCmsn(session, cmsn, bu, true);
        for (CmSubscriptionInfoDTO dto : subscriptions) {
            String login = dto.getLoginid();
            subLogins.add(login);
            emailByLogin.put(login, dto.getEmail());
        }
    }

    private TEmailOptions getEmailOptions(Session session, String businessUnit) throws Exception {
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, businessUnit, "CRONS", "EMAIL",
                "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        }
        return emailOptions;
    }

    private boolean shouldAcIdReceiveEmail(AcIds acIds, String receiveEmailForModule) {
        return acIds != null && StringUtils.isNotEmpty(acIds.getEmail()) && "T".equals(receiveEmailForModule);
    }

    private String processRecipientIdForEmail(Session session, String recipientId, String businessUnit, Map<String, String> emailByLogin,
                                              Map<String, String> nameByLogin,
                                              Set<String> primaryLogins,
                                              Set<String> ccLogins,
                                              MODULE_NAME moduleName,
                                              boolean forCC,
                                              boolean forApprovals) {
        String rtype = "U";
        if (TipUtils.isApprovalGroup(recipientId)) {
            approvalGroupLogins(session, recipientId, businessUnit, primaryLogins, ccLogins, emailByLogin,
                    nameByLogin, 0, forCC, moduleName, forApprovals);
            rtype = "G";
        } else {
            AcIds acIds = businessUnitDAO.getAcIds(session, recipientId);
            if (!isNull(acIds) && shouldAcIdReceiveEmail(acIds, !isNull(approvalGroupService.getLoginIdToNotify(session, moduleName, recipientId)) ? "T" : "F")) {
                if (forCC) {
                    ccLogins.add(recipientId);
                } else {
                    primaryLogins.add(recipientId);
                }
                emailByLogin.put(recipientId, acIds.getEmail());
                String fullName = StringHelper.getConcatenatedString(acIds.getFirstname(), acIds.getLastname());
                nameByLogin.put(recipientId, fullName);
            }
        }
        return rtype;
    }

    public boolean sendApqSubscriptionEmailsWhileProcessing(ApqRecord apqRecord,
                                                             String comments, String changedToStatus,
                                                             Set<String> ignoreLoginIds) {
        boolean result;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(apqRecord.getBusinessUnit());
            String templateDescription = "Default APQ Notification Template";
            GNotificationTemplate subscriberNotificationTemplate = new GNotificationTemplate();
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "APQ", businessUnitList);
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, subscriberNotificationTemplate);
            }

            subscriberNotificationTemplate.setSubject("You have Subscribed to APQ Document " + apqRecord.getApqnumber() + " and the Status has Changed to " + changedToStatus);
            Set<String> subscriberLogins = new HashSet<>();
            Map<String, String> subscriberEmailByLogin = new HashMap<>();
            getApqSubscriptions(session, apqRecord.getApqsn(), apqRecord.getBusinessUnit(), subscriberLogins,
                    subscriberEmailByLogin);
            if (ignoreLoginIds != null && !ignoreLoginIds.isEmpty()) {
                subscriberLogins.removeAll(ignoreLoginIds);
            }
            result = sendApqEmail(session, subscriberNotificationTemplate, templateDescription, false, apqRecord,
                    this.getEmailOptions(session, apqRecord.getBusinessUnit()), "U", comments, subscriberLogins,
                    new HashSet<>(), subscriberEmailByLogin, null, false);
            tx.commit();
        } catch (Exception ex) {
            if(tx != null) {
                tx.rollback();
            }
            result = false;
        } finally {
            session.close();
        }
        return result;
    }

    private boolean sendApqEmail(Session session, GNotificationTemplate notificationTemplate, String templateDescription,
                                 boolean escalation, ApqRecord apqRecord, TEmailOptions emailOptions, String rtype,
                                 String comments, Set<String> primaryLogins, Set<String> ccLogins,
                                 Map<String, String> emailByLogin, ApqTaskPlan taskPlanRecord, boolean forApprovals) throws ExecutionException, InterruptedException {
        if (!primaryLogins.isEmpty()) {
            //Format assigned to
            String formattedWhoResp = "";
            Set<String> assignedToLogin = new HashSet<>();
            Map<String, String> assignedToEmailByLogin = new HashMap<>();
            Map<String, String> assignedNameByLogin = new HashMap<>();
            processRecipientIdForEmail(session, apqRecord.getApqWhoResp(), apqRecord.getBusinessUnit(),
                    assignedToEmailByLogin, assignedToEmailByLogin,
                    new HashSet<>(), new HashSet<>(),
                    MODULE_NAME.APQ, false, forApprovals);
            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
            //Format assigned to ends

            populateTemplateFieldsForApq(notificationTemplate, apqRecord, comments, emailOptions, formattedWhoResp, taskPlanRecord);

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("APQ", primaryLogins, true, escalation, apqRecord.getBusinessUnit(), apqRecord.getApqWhoResp(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("APQ", ccLogins, false, escalation, apqRecord.getBusinessUnit(), apqRecord.getApqWhoResp(), rtype, notificationTemplate, emailByLogin);


            return sendCommonRecordEmail(notificationTemplate, templateDescription,
                    primaryLogins, ccLogins, emailByLogin,
                    "Adv. Product Quality", apqRecord.getApqWhoResp(), rtype, apqRecord.getApqnumber(),
                    emailOptions, escalation);
        } else {
            return true;
        }
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForApq(Session session, ApqRecord apqRecord, String templateDescription, String comments,
                                                            String toId, String ccLoginId, boolean escalation,
                                                            boolean isTaskAssignee, ApqTaskPlan taskPlanRecord,  boolean forApprovals) throws Exception {
        boolean result;
        String taskAssignedTo = taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null;
        Pair<Boolean,Set<String>> response = new Pair<>(true, new HashSet<>());
        if (apqRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default APQ Escalation Template" : "Default APQ Notification Template";
            }
            TEmailOptions emailOptions = this.getEmailOptions(session, apqRecord.getBusinessUnit());

            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(apqRecord.getBusinessUnit());

            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "APQ", businessUnitList);
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(apqRecord.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("APQ");
                notificationTemplate.setSubject(escalation ? "APQ Escalation" : "APQ Notification");
                notificationTemplate.setDescription("Template Not Found");
            }

            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            if (StringUtils.isEmpty(toId)) {
                toId = apqRecord.getApqWhoResp();
            }
            String rtype = processRecipientIdForEmail(session, toId, apqRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.APQ, false, forApprovals);
            if ("U".equals(rtype) && escalation && !updateCCForEscalation(session, ccLogins, !isTaskAssignee ? apqRecord.getApqWhoResp() : taskAssignedTo,
                    toId, apqRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.APQ)) {
                return response;
            }

            if (!toId.equals(apqRecord.getApqWhoResp()) && !escalation && !isTaskAssignee) {
                toId = apqRecord.getApqWhoResp();
                rtype = processRecipientIdForEmail(session, toId, apqRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.APQ, false, forApprovals);
            }

            if (StringUtils.isNotEmpty(ccLoginId)) {
                processRecipientIdForEmail(session, ccLoginId, apqRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.APQ, true, forApprovals);
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }

            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

//            if (primaryLogins.isEmpty() && !ccLogins.isEmpty()) {
//                primaryLogins.addAll(ccLogins);
//                ccLogins.removeAll(ccLogins);
//            }

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            String sep = System.lineSeparator();

            if (isTaskAssignee) {
                notificationTemplate.setContentText(
                        notificationTemplate.getContentText() + sep + sep + "<b style='color: red;'>Note: You are receiving this " +
                                "email because one or more tasks have been assigned to you. Please review the document for further details.<b>");
            }

            result = sendApqEmail(session, notificationTemplate, templateDescription,
                    escalation, apqRecord, emailOptions, rtype,
                    comments, primaryLogins, ccLogins, emailByLogin, taskPlanRecord, forApprovals);
            response = new Pair<>(result, primaryLogins);
        }
        session.flush();
        return response;
    }


    public void populateTemplateFieldsForCm(GNotificationTemplate template, CmRecord cmRecord, String comments,
                                             TEmailOptions emailOptions, String formattedWhoResp, CmTaskPlan taskPlanRecord) {

        if (template != null) {
            template.setContentText(populateFieldsForCm(template.getContentText(), cmRecord, false, comments, emailOptions,
                    formattedWhoResp, taskPlanRecord));
            template.setSubject(populateFieldsForCm(template.getSubject(), cmRecord, true, comments, emailOptions,
                    formattedWhoResp, taskPlanRecord));
            // to handle default notifications
            if ("SMTP_USERNAME".equals(template.getFromEmail())) {
                template.setFromEmail(emailOptions.smtpUserName);
            }
        }
    }


    public String populateFieldsForCm(String text, CmRecord cmRecord, boolean forSubject, String comments,
                                       TEmailOptions emailOptions, String formattedWhoResp, CmTaskPlan taskPlanRecord) {

        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.changemanagement" +
                        ".cmidentification&cmsn=<cmsn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", sanitizeRecordLink(emailOptions.smtpHttpEmailOverrideServer));
                recordLink = recordLink.replace("<cmsn>", String.valueOf(cmRecord.getCmsn()));
                recordLink = recordLink.replace("<businessUnit>", cmRecord.getBusinessUnit());
                text = populateRecordLink(text, recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields("CM Number"), cmRecord.getCmnumber());
        text = text.replace(generateKeyForFields("CM Type"), cmRecord.getCmType());
        text = text.replace(generateKeyForFields("CM Status"), cmRecord.getCmStatus());
        text = text.replace(generateKeyForFields("Date Created"),
                sanitizeString(getDateString(cmRecord.getCmDateCreat())));
        text = text.replace(generateKeyForFields("Supplier Number"), sanitizeString(cmRecord.getCmSupplier()));
        String supplierName = "";
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(cmRecord.getBusinessUnit());
        GVendor vendor = supplierDAO.getSupplier(cmRecord.getCmSupplier(), cmRecord.getBusinessUnit(),
                businessUnit.getParentBu());
        if (vendor != null) {
            supplierName = vendor.getVName();
        }
        text = text.replace(generateKeyForFields("Supplier Name"), sanitizeString(supplierName));
        text = text.replace(generateKeyForFields("Part Number"), sanitizeString(cmRecord.getCmPn()));
        text = text.replace(generateKeyForFields("PO Number"), sanitizeString(cmRecord.getCmPo()));
        text = text.replace(generateKeyForFields("Project"), sanitizeString(cmRecord.getCmProject()));
        text = text.replace(generateKeyForFields("Owner"), sanitizeString(cmRecord.getOwner()));
        text = text.replace(generateKeyForFields("Date Due"), getDateString(cmRecord.getDueDate()));
        text = text.replace(generateKeyForFields("Date Extended"), getDateString(cmRecord.getCmExtension()));
        text = text.replace(generateKeyForFields("Date Modified"), getDateString(cmRecord.getDateModified()));

        String whoModified = isNull(taskPlanRecord) ? cmRecord.getWhoModified() : taskPlanRecord.getWhoModified();
        text = text.replace(generateKeyForFields(forSubject, "Who Modified"), sanitizeString(whoModified));
        text = text.replace(generateKeyForFields(forSubject, "Who Modified Details"), getLoginIdDetailsString(whoModified));

        text = text.replace(generateKeyForFields("CM Who Resp"), sanitizeString(cmRecord.getCmWhoResp()));
        text = text.replace(generateKeyForFields("CM Who Resp Details"), getLoginIdDetailsString(cmRecord.getCmWhoResp()));
        text = text.replace(generateKeyForFields("Task Code"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getTaskCode() : null));
        text = text.replace(generateKeyForFields("Task Description"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getTaskDesc() : null));
        text = text.replace(generateKeyForFields("Task Due Date"), getDateString(taskPlanRecord != null ? taskPlanRecord.getDateActionDue() : null));

        text = text.replace(generateKeyForFields("Business Unit"), sanitizeString(cmRecord.getBusinessUnit()));
        text = text.replace(generateKeyForFields("CM Summary"), sanitizeString(cmRecord.getCmSummary()));
        text = text.replace(generateKeyForFields("DATE_MODIFIED"), getDateString(cmRecord.getDateModified()));


        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("AC_IDS.FIRSTNAME, LASTNAME, EMAIL"), formattedWhoResp);
            if (isNullorEmpty(comments)) {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), "without comment");
            } else {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), "with comment: " + comments);
            }
        }
        return text;
    }

    private boolean sendCmEmail(Session session, GNotificationTemplate notificationTemplate, String templateDescription,
                                 boolean escalation, CmRecord cmRecord, TEmailOptions emailOptions, String rtype,
                                 String comments, Set<String> primaryLogins, Set<String> ccLogins,
                                 Map<String, String> emailByLogin, CmTaskPlan taskPlanRecord, boolean forApprovals) throws ExecutionException, InterruptedException {
        if (!primaryLogins.isEmpty()) {
            //Format assigned to
            String formattedWhoResp = "";
            Set<String> assignedToLogin = new HashSet<>();
            Map<String, String> assignedToEmailByLogin = new HashMap<>();
            Map<String, String> assignedNameByLogin = new HashMap<>();
            processRecipientIdForEmail(session, cmRecord.getCmWhoResp(), cmRecord.getBusinessUnit(),
                    assignedToEmailByLogin, assignedToEmailByLogin,
                    new HashSet<>(), new HashSet<>(),
                    MODULE_NAME.CM, false, forApprovals);
            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
            //Format assigned to ends

            populateTemplateFieldsForCm(notificationTemplate, cmRecord, comments, emailOptions, formattedWhoResp, taskPlanRecord);

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("CM", primaryLogins, true, escalation, cmRecord.getBusinessUnit(), cmRecord.getCmWhoResp(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("CM", ccLogins, false, escalation, cmRecord.getBusinessUnit(), cmRecord.getCmWhoResp(), rtype, notificationTemplate, emailByLogin);

            return sendCommonRecordEmail(notificationTemplate, templateDescription,
                    primaryLogins, ccLogins, emailByLogin,
                    "Change Management", cmRecord.getCmWhoResp(), rtype, cmRecord.getCmnumber(),
                    emailOptions, escalation);
        } else {
            return true;
        }
    }

    @Transactional
    public EmailResponseDTO writeEmailRecordForFmeEscalation(FmeRecord fmeRecord, String templateDescription, String comments,
                                                             boolean isTaskAssignee, FmeTaskPlanDTO taskPlanRecord) throws Exception {

        boolean isEmailSent = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        String toId = "";
        String lastEscLoginid = (isTaskAssignee) ? taskPlanRecord.getLastEscLoginid() : fmeRecord.getLastEscLoginid();

        if (!isNullorEmpty(lastEscLoginid)) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(lastEscLoginid, fmeRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = (isTaskAssignee) ? taskPlanRecord.getAssignTo() : fmeRecord.getFmeWhoResp();
        }

        Session session = sessionFactory.getCurrentSession();
        if (!isNullorEmpty(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(fmeRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                isEmailSent = false;
                showErrorLogForInactiveApprovalGroups("FME", toId, true, fmeRecord.getBusinessUnit(), fmeRecord.getFmeWhoResp(), "G");
            } else {
                isEmailSent = writeEmailRecordForFme(session, fmeRecord, templateDescription, comments,
                        toId, null, true,
                        isTaskAssignee, taskPlanRecord, false).getLeft();
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
        }
        if(!isNullorEmpty(toId) && !TipUtils.isApprovalGroup(toId)) {
            acIds = businessUnitDAO.getAcIds(session, toId);
        }
        if (isEmailSent) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(true);
        }

        return emailResponse;
    }

    @Transactional
    public EmailResponseDTO writeEmailRecordForRskEscalation(RskRecord rskRecord, String templateDescription, String comments,
                                                             boolean isTaskAssignee, RskTaskPlanDTO taskPlanRecord) throws Exception {

        boolean isEmailSent = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        String toId = "";
        String lastEscLoginid = (isTaskAssignee) ? taskPlanRecord.getLastEscLoginid() : rskRecord.getLastEscLoginid();

        if (!isNullorEmpty(lastEscLoginid)) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(lastEscLoginid, rskRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = (isTaskAssignee) ? taskPlanRecord.getAssignTo() : rskRecord.getRskWhoResp();
        }

        Session session = sessionFactory.getCurrentSession();
        if (!isNullorEmpty(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(rskRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                isEmailSent = false;
                showErrorLogForInactiveApprovalGroups("RSK", toId, true, rskRecord.getBusinessUnit(), rskRecord.getRskWhoResp(), "G");
            } else {
                isEmailSent = writeEmailRecordForRsk(session, rskRecord, templateDescription, comments,
                        toId, null, true,
                        isTaskAssignee, taskPlanRecord, false).getLeft();
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
        }
        if(!isNullorEmpty(toId) && !TipUtils.isApprovalGroup(toId)) {
            acIds = businessUnitDAO.getAcIds(session, toId);
        }
        if (isEmailSent) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(true);
        }

        return emailResponse;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForSpc(String toId, String identifier, long sessionSn, String loginId, List<String> events, String businessUnit) {
        Pair<Boolean,Set<String>> res = new Pair<>(false, new HashSet<>());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForSpc(session, toId, identifier, sessionSn, loginId, events, businessUnit);

            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            e.printStackTrace();
        } finally {
            session.close();
        }
        return res;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForSpc(Session session, String toId, String identifier, long sessionSn,
                                                            String loginId, List<String> events, String businessUnit) throws Exception {
        boolean result;
        Pair<Boolean,Set<String>> response = new Pair<>(true, new HashSet<>());
        String templateDescription = "Default Event Template";

        TEmailOptions emailOptions = this.getEmailOptions(session, businessUnit);

        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(businessUnit);

//        GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
//                templateDescription, "SPC", businessUnitList);
        GNotificationTemplate notificationTemplate = new GNotificationTemplate();
//        if (notificationTemplateDb != null) {
//            BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
//        } else {
//            notificationTemplate = null;
//        }

        StringBuilder sb = new StringBuilder();
        sb.append("SPC criterion ");
        sb.append("&lt;Identifier&gt;");
        sb.append(" and SPC session ");
        sb.append("&lt;Session SN&gt;");
        sb.append(" in Business Unit ");
        sb.append("&lt;Business Unit&gt;");
        sb.append(" had the following control failures in response to data point(s) entered by ");
        sb.append("&lt;Login ID&gt;");
        sb.append(" (");
        sb.append("&lt;Login ID Details&gt;");
        sb.append("):");
        sb.append("<br><br>");
        sb.append("&lt;Events&gt;");
        notificationTemplate.setContentText(sb.toString());
        notificationTemplate.setSubject("Control failure(s) for SPC criterion <Identifier> and SPC session <Session SN> in Business Unit <Business Unit>");
        notificationTemplate.setModuleType("SPC");
        notificationTemplate.setBusinessUnit(businessUnit);

        Map<String, String> emailByLogin = new HashMap<>();
        Map<String, String> nameByLogin = new HashMap<>();
        Set<String> primaryLogins = new HashSet<>();

        String rtype = processRecipientIdForEmail(session, toId, businessUnit, emailByLogin, nameByLogin, primaryLogins, new HashSet<String>(), MODULE_NAME.SPC, false, false);

        result = sendSpcEmail(session, notificationTemplate, templateDescription, toId,
                identifier, sessionSn, loginId, events, businessUnit, emailOptions, rtype,
                primaryLogins, new HashSet<String>(), emailByLogin);
        response = new Pair<>(result, primaryLogins);

        session.flush();
        return response;
    }

    private boolean sendSpcEmail(Session session, GNotificationTemplate notificationTemplate, String templateDescription, //NOPMD
                                 String toId, String identifier, long sessionSn,
                                 String loginId, List<String> events, String businessUnit,
                                 TEmailOptions emailOptions, String rtype,
                                 Set<String> primaryLogins, Set<String> ccLogins,
                                 Map<String, String> emailByLogin) throws ExecutionException, InterruptedException {
        if (!primaryLogins.isEmpty() && !isNull(notificationTemplate)) {
            //Format assigned to
//            String formattedWhoResp = "";
//            Set<String> assignedToLogin = new HashSet<>();
//            Map<String, String> assignedToEmailByLogin = new HashMap<>();
//            Map<String, String> assignedNameByLogin = new HashMap<>();
//            processRecipientIdForEmail(session, toId, businessUnit,
//                    assignedToEmailByLogin, assignedToEmailByLogin,
//                    new HashSet<>(), new HashSet<>(),
//                    MODULE_NAME.SPC, false, false);
//            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
//            //Format assigned to ends

            populateTemplateFieldsForSpc(notificationTemplate, identifier, sessionSn, loginId, events, businessUnit, emailOptions);

            return sendCommonRecordEmail(notificationTemplate, templateDescription,
                    primaryLogins, ccLogins, emailByLogin,
                    "Statistical Process Control", toId, rtype, ((Long)sessionSn).toString(),
                    emailOptions, false);
        } else {
            return true;
        }
    }

    public void populateTemplateFieldsForSpc(GNotificationTemplate template, String identifier, long sessionSn,
                                             String loginId, List<String> events, String businessUnit,
                                             TEmailOptions emailOptions) {

        template.setContentText(populateFieldsForSpc(template.getContentText(), identifier, sessionSn, loginId, events,
                businessUnit, emailOptions, false));
        template.setSubject(populateFieldsForSpc(template.getSubject(), identifier, sessionSn, loginId, events,
                businessUnit, emailOptions, true));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateFieldsForSpc(String text, String identifier, long sessionSn, String loginId, List<String> events, String businessUnit,
                                       TEmailOptions emailOptions, boolean forSubject) {
        StringBuilder sb = new StringBuilder();

        if (events.contains("XBAR_WECO_1_OUTSIDE_ZONE_A")) {
            sb.append("1 X bar subgroup outside Zone A<br>");
        }
        if (events.contains("XBAR_WECO_2_OF_3_SUCC_IN_ZONE_A")) {
            sb.append("2 out of 3 successive X bar subgroups in or beyond Zone A<br>");
        }
        if (events.contains("XBAR_WECO_4_OF_5_SUCC_IN_ZONE_B")) {
            sb.append("4 out of 5 successive X bar subgroups in or beyond Zone B<br>");
        }
        if (events.contains("XBAR_WECO_8_SUCC_IN_ZONE_C")) {
            sb.append("8 successive X bar subgroups on one side of Zone C<br>");
        }
        if (events.contains("XBAR_WECO_6_CONS_TREND")) {
            sb.append("6 consecutive X bar subgroups trending up or down<br>");
        }
        if (events.contains("XBAR_WECO_14_CONS_ALT")) {
            sb.append("14 consecutive X bar subgroups on alternating sides<br>");
        }
        if (events.contains("XBAR_WECO_8_CONS_NOT_IN_ZONE_C")) {
            sb.append("8 consecutive X bar subgroups not in Zone C<br>");
        }
        if (events.contains("XBAR_WECO_15_CONS_IN_ZONE_C")) {
            sb.append("15 consecutive X bar subgroups in Zone C<br>");
        }
        if (events.contains("RANGE_WECO_1_OUTSIDE_ZONE_A")) {
            sb.append("1 range subgroup outside Zone A<br>");
        }
        if (events.contains("RANGE_WECO_2_OF_3_SUCC_IN_ZONE_A")) {
            sb.append("2 out of 3 successive range subgroups in or beyond Zone A<br>");
        }
        if (events.contains("RANGE_WECO_4_OF_5_SUCC_IN_ZONE_B")) {
            sb.append("4 out of 5 successive range subgroups in or beyond Zone B<br>");
        }
        if (events.contains("RANGE_WECO_8_SUCC_IN_ZONE_C")) {
            sb.append("8 successive range subgroups on one side of Zone C<br>");
        }
        if (events.contains("RANGE_WECO_6_CONS_TREND")) {
            sb.append("6 consecutive range subgroups trending up or down<br>");
        }
        if (events.contains("RANGE_WECO_14_CONS_ALT")) {
            sb.append("14 consecutive range subgroups on alternating sides<br>");
        }
        if (events.contains("RANGE_WECO_8_CONS_NOT_IN_ZONE_C")) {
            sb.append("8 consecutive range subgroups not in Zone C<br>");
        }
        if (events.contains("RANGE_WECO_15_CONS_IN_ZONE_C")) {
            sb.append("15 consecutive range subgroups in Zone C<br>");
        }

        text = text.replace(generateKeyForFields(forSubject, "Identifier"), sanitizeString(identifier));
        text = text.replace(generateKeyForFields(forSubject, "Session SN"), ((Long)sessionSn).toString());
        text = text.replace(generateKeyForFields(forSubject, "Events"), sb.toString());
        text = text.replace(generateKeyForFields(forSubject, "Login ID"), sanitizeString(loginId));
        text = text.replace(generateKeyForFields(forSubject, "Login ID Details"), getLoginIdDetailsString(loginId));
        text = text.replace(generateKeyForFields(forSubject, "Business Unit"), sanitizeString(businessUnit));
        return text;
    }

    private void getFmeSubscriptions(Session session, long fmesn, String bu, Set<String> subLogins, Map<String, String> emailByLogin) {
        List<FmeSubscriptionInfoDTO> subscriptions = subscriptionDAO.getFmeSubscriptionListByFmesn(session, fmesn, bu, true);
        for (FmeSubscriptionInfoDTO dto : subscriptions) {
            String login = dto.getLoginid();
            subLogins.add(login);
            emailByLogin.put(login, dto.getEmail());
        }
    }

    private void getRskSubscriptions(Session session, long rsksn, String bu, Set<String> subLogins, Map<String, String> emailByLogin) {
        List<RskSubscriptionInfoDTO> subscriptions = subscriptionDAO.getRskSubscriptionListByRsksn(session, rsksn, bu, true);
        for (RskSubscriptionInfoDTO dto : subscriptions) {
            String login = dto.getLoginid();
            subLogins.add(login);
            emailByLogin.put(login, dto.getEmail());
        }
    }

    public void populateTemplateFieldsForApq(GNotificationTemplate template, ApqRecord apqRecord, String comments,
                                                  TEmailOptions emailOptions, String formattedWhoResp, ApqTaskPlan taskPlanRecord) {

        template.setContentText(populateFieldsForApq(template.getContentText(), apqRecord, false, comments, emailOptions,
                formattedWhoResp, taskPlanRecord));
        template.setSubject(populateFieldsForApq(template.getSubject(), apqRecord, true, comments, emailOptions,
                formattedWhoResp, taskPlanRecord));
        // to handle default notifications
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateFieldsForApq(String text, ApqRecord apqRecord, boolean forSubject, String comments,
                                       TEmailOptions emailOptions, String formattedWhoResp, ApqTaskPlan taskPlanRecord) {

        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.advproductquality" +
                        ".apqidentification&apqsn=<apqsn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", sanitizeRecordLink(emailOptions.smtpHttpEmailOverrideServer));
                recordLink = recordLink.replace("<apqsn>", String.valueOf(apqRecord.getApqsn()));
                recordLink = recordLink.replace("<businessUnit>", apqRecord.getBusinessUnit());
                text = populateRecordLink(text, recordLink);
            } else {
                text = text.replace(generateKeyForFields("Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields("APQ Number"), apqRecord.getApqnumber());
        text = text.replace(generateKeyForFields("APQ Type"), apqRecord.getApqType());
        text = text.replace(generateKeyForFields("APQ Status"), apqRecord.getApqStatus());
        text = text.replace(generateKeyForFields("Date Created"),
                sanitizeString(getDateString(apqRecord.getApqDateCreat())));
        text = text.replace(generateKeyForFields("Supplier Number"), sanitizeString(apqRecord.getApqSupplier()));
        String supplierName = "";
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(apqRecord.getBusinessUnit());
        GVendor vendor = supplierDAO.getSupplier(apqRecord.getApqSupplier(), apqRecord.getBusinessUnit(),
                businessUnit.getParentBu());
        if (vendor != null) {
            supplierName = vendor.getVName();
        }
        text = text.replace(generateKeyForFields("Supplier Name"), sanitizeString(supplierName));
        text = text.replace(generateKeyForFields("Part Number"), sanitizeString(apqRecord.getApqPn()));
        text = text.replace(generateKeyForFields("PO Number"), sanitizeString(apqRecord.getApqPo()));
        text = text.replace(generateKeyForFields("Project"), sanitizeString(apqRecord.getApqProject()));
        text = text.replace(generateKeyForFields("Owner"), sanitizeString(apqRecord.getOwner()));
        text = text.replace(generateKeyForFields("Date Due"), getDateString(apqRecord.getDueDate()));
        text = text.replace(generateKeyForFields("Date Extended"), getDateString(apqRecord.getApqExtension()));
        text = text.replace(generateKeyForFields("Date Modified"), getDateString(apqRecord.getDateModified()));

        String whoModified = isNull(taskPlanRecord) ? apqRecord.getWhoModified() : taskPlanRecord.getWhoModified();
        text = text.replace(generateKeyForFields(forSubject, "Who Modified"), sanitizeString(whoModified));
        text = text.replace(generateKeyForFields(forSubject, "Who Modified Details"), getLoginIdDetailsString(whoModified));

        text = text.replace(generateKeyForFields("APQ Who Resp"), sanitizeString(apqRecord.getApqWhoResp()));
        text = text.replace(generateKeyForFields("APQ Who Resp Details"), getLoginIdDetailsString(apqRecord.getApqWhoResp()));
        text = text.replace(generateKeyForFields("Task Code"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getTaskCode() : null));
        text = text.replace(generateKeyForFields("Task Description"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getTaskDesc() : null));
        text = text.replace(generateKeyForFields("Task Due Date"), getDateString(taskPlanRecord != null ? taskPlanRecord.getDateActionDue() : null));

        text = text.replace(generateKeyForFields("Business Unit"), sanitizeString(apqRecord.getBusinessUnit()));
        text = text.replace(generateKeyForFields("APQ Summary"), sanitizeString(apqRecord.getApqSummary()));
        text = text.replace(generateKeyForFields("DATE_MODIFIED"), getDateString(apqRecord.getDateModified()));


        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields("AC_IDS.FIRSTNAME, LASTNAME, EMAIL"), formattedWhoResp);
            if (isNullorEmpty(comments)) {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), "without comment");
            } else {
                text = text.replace(generateKeyForFields("WITH_COMMENTS"), "with comment: " + comments);
            }
        }
        return text;
    }

    private void getApqSubscriptions(Session session, long apqsn, String bu, Set<String> subLogins, Map<String, String> emailByLogin) {
        List<ApqSubscriptionInfoDTO> subscriptions = subscriptionDAO.getApqSubscriptionListByApqsn(session, apqsn, bu, true);
        for (ApqSubscriptionInfoDTO dto : subscriptions) {
            String login = dto.getLoginid();
            subLogins.add(login);
            emailByLogin.put(login, dto.getEmail());
        }
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForFme(FmeRecord fmeRecord, String templateDescription, String comments,
                                                            String toId, String ccLoginId, boolean escalation,
                                                            boolean isTaskAssignee, FmeTaskPlanDTO taskPlanRecord, boolean forApprovals) {
        Pair<Boolean,Set<String>> res = new Pair<>(false, new HashSet<>());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForFme(session, fmeRecord, templateDescription, comments,
                    toId, ccLoginId, escalation,
                    isTaskAssignee, taskPlanRecord, forApprovals);

            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            e.printStackTrace();
        } finally {
            session.close();
        }
        return res;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForRsk(RskRecord rskRecord, String templateDescription, String comments,
                                                            String toId, String ccLoginId, boolean escalation,
                                                            boolean isTaskAssignee, RskTaskPlanDTO taskPlanRecord, boolean forApprovals) {
        Pair<Boolean,Set<String>> res = new Pair<>(false, new HashSet<>());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = writeEmailRecordForRsk(session, rskRecord, templateDescription, comments,
                    toId, ccLoginId, escalation,
                    isTaskAssignee, taskPlanRecord, forApprovals);

            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            e.printStackTrace();
        } finally {
            session.close();
        }
        return res;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForFme(Session session, FmeRecord fmeRecord, String templateDescription, String comments,
                                                            String toId, String ccLoginId, boolean escalation,
                                                            boolean isTaskAssignee, FmeTaskPlanDTO taskPlanRecord,  boolean forApprovals) throws Exception {
        boolean result;
        String taskAssignedTo = taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null;
        Pair<Boolean,Set<String>> response = new Pair<>(true, new HashSet<>());
        if (fmeRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default FME Escalation Template" : "Default FME Notification Template";
            }
            TEmailOptions emailOptions = this.getEmailOptions(session, fmeRecord.getBusinessUnit());

            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(fmeRecord.getBusinessUnit());

            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "FME", businessUnitList);
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(fmeRecord.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("FME");
                notificationTemplate.setSubject(escalation ? "FME Escalation" : "FME Notification");
                notificationTemplate.setDescription("Template Not Found");
            }

            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            if (StringUtils.isEmpty(toId)) {
                toId = fmeRecord.getFmeWhoResp();
            }
            String rtype = processRecipientIdForEmail(session, toId, fmeRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.FME, false, forApprovals);
            if ("U".equals(rtype) && escalation && !updateCCForEscalation(session, ccLogins, !isTaskAssignee ? fmeRecord.getFmeWhoResp() : taskAssignedTo,
                    toId, fmeRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.FME)) {
                return response;
            }

            if (!toId.equals(fmeRecord.getFmeWhoResp()) && !escalation && !isTaskAssignee) {
                toId = fmeRecord.getFmeWhoResp();
                rtype = processRecipientIdForEmail(session, toId, fmeRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.FME, false, forApprovals);
            }

            if (StringUtils.isNotEmpty(ccLoginId)) {
                processRecipientIdForEmail(session, ccLoginId, fmeRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.FME, true, forApprovals);
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }

            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty()) {
                primaryLogins.addAll(ccLogins);
                ccLogins.removeAll(ccLogins);
            }

            String sep = System.lineSeparator();

            if (isTaskAssignee) {
                notificationTemplate.setContentText(
                        notificationTemplate.getContentText() + sep + sep + "<b style='color: red;'>Note: You are receiving this " +
                                "email because one or more tasks have been assigned to you. Please review the document for further details.<b>");
            }

            result = sendFmeEmail(session, notificationTemplate, templateDescription,
                    escalation, fmeRecord, emailOptions, rtype,
                    comments, primaryLogins, ccLogins, emailByLogin, taskPlanRecord, forApprovals);
            response = new Pair<>(result, primaryLogins);
        }
        session.flush();
        return response;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForRsk(Session session, RskRecord rskRecord, String templateDescription, String comments,
                                                            String toId, String ccLoginId, boolean escalation,
                                                            boolean isTaskAssignee, RskTaskPlanDTO taskPlanRecord,  boolean forApprovals) throws Exception {
        boolean result;
        String taskAssignedTo = taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null;
        Pair<Boolean,Set<String>> response = new Pair<>(true, new HashSet<>());
        if (rskRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default Escalation Template" : "Default Notification Template";
            }
            TEmailOptions emailOptions = this.getEmailOptions(session, rskRecord.getBusinessUnit());

            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(rskRecord.getBusinessUnit());

            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "RSK", businessUnitList);
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(rskRecord.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("RSK");
                notificationTemplate.setSubject(escalation ? "RSK Escalation" : "RSK Notification");
                notificationTemplate.setDescription("Template Not Found");
            }

            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            if (StringUtils.isEmpty(toId)) {
                toId = rskRecord.getRskWhoResp();
            }
            String rtype = processRecipientIdForEmail(session, toId, rskRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.RSK, false, forApprovals);
            if ("U".equals(rtype) && escalation && !updateCCForEscalation(session, ccLogins, !isTaskAssignee ? rskRecord.getRskWhoResp() : taskAssignedTo,
                    toId, rskRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.RSK)) {
                return response;
            }

            if (!toId.equals(rskRecord.getRskWhoResp()) && !escalation && !isTaskAssignee) {
                toId = rskRecord.getRskWhoResp();
                rtype = processRecipientIdForEmail(session, toId, rskRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.RSK, false, forApprovals);
            }

            if (StringUtils.isNotEmpty(ccLoginId)) {
                processRecipientIdForEmail(session, ccLoginId, rskRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.RSK, true, forApprovals);
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception e) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }

            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty()) {
                primaryLogins.addAll(ccLogins);
                ccLogins.removeAll(ccLogins);
            }

            String sep = System.lineSeparator();

            if (isTaskAssignee) {
                notificationTemplate.setContentText(
                        notificationTemplate.getContentText() + sep + sep + "<b style='color: red;'>Note: You are receiving this " +
                                "email because one or more tasks have been assigned to you. Please review the document for further details.<b>");
            }

            result = sendRskEmail(session, notificationTemplate, templateDescription,
                    escalation, rskRecord, emailOptions, rtype,
                    comments, primaryLogins, ccLogins, emailByLogin, taskPlanRecord, forApprovals);
            response = new Pair<>(result, primaryLogins);
        }
        session.flush();
        return response;
    }

    public boolean sendFmeSubscriptionEmailsWhileProcessing(FmeRecord fmeRecord,
                                                            String comments, String changedToStatus,
                                                            Set<String> ignoreLoginIds) {
        boolean result;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(fmeRecord.getBusinessUnit());
            String templateDescription = "Default FME Reassignment Template";
            GNotificationTemplate subscriberNotificationTemplate = new GNotificationTemplate();
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "FME", businessUnitList);
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, subscriberNotificationTemplate);
            }

            subscriberNotificationTemplate.setSubject("You have Subscribed to FME Document " + fmeRecord.getFmenumber() + " and the Status has Changed to " + changedToStatus);
            Set<String> subscriberLogins = new HashSet<>();
            Map<String, String> subscriberEmailByLogin = new HashMap<>();
            getFmeSubscriptions(session, fmeRecord.getFmesn(), fmeRecord.getBusinessUnit(), subscriberLogins,
                    subscriberEmailByLogin);
            if (ignoreLoginIds != null && !ignoreLoginIds.isEmpty()) {
                subscriberLogins.removeAll(ignoreLoginIds);
            }
            result = sendFmeEmail(session, subscriberNotificationTemplate, templateDescription, false, fmeRecord,
                    this.getEmailOptions(session, fmeRecord.getBusinessUnit()), "U", comments, subscriberLogins,
                    new HashSet<>(), subscriberEmailByLogin, null, false);
            tx.commit();
        } catch (Exception ex) {
            if(tx != null) {
                tx.rollback();
            }
            result = false;
        } finally {
            session.close();
        }
        return result;
    }

    public boolean sendRskSubscriptionEmailsWhileProcessing(RskRecord rskRecord,
                                                            String comments, String changedToStatus,
                                                            Set<String> ignoreLoginIds) {
        boolean result;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(rskRecord.getBusinessUnit());
            String templateDescription = "Default RSK Reassignment Template";
            GNotificationTemplate subscriberNotificationTemplate = new GNotificationTemplate();
            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "RSK", businessUnitList);
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, subscriberNotificationTemplate);
            }

            subscriberNotificationTemplate.setSubject("You have Subscribed to RSK Document " + rskRecord.getRsknumber() + " and the Status has Changed to " + changedToStatus);
            subscriberNotificationTemplate.setContentText("You have Subscribed to RSK Document " + rskRecord.getRsknumber() + " and the Status has Changed to " + changedToStatus);
            Set<String> subscriberLogins = new HashSet<>();
            Map<String, String> subscriberEmailByLogin = new HashMap<>();
            getRskSubscriptions(session, rskRecord.getRsksn(), rskRecord.getBusinessUnit(), subscriberLogins,
                    subscriberEmailByLogin);
            if (ignoreLoginIds != null && !ignoreLoginIds.isEmpty()) {
                subscriberLogins.removeAll(ignoreLoginIds);
            }
            result = sendRskEmail(session, subscriberNotificationTemplate, templateDescription, false, rskRecord,
                    this.getEmailOptions(session, rskRecord.getBusinessUnit()), "U", comments, subscriberLogins,
                    new HashSet<>(), subscriberEmailByLogin, null, false);
            tx.commit();
        } catch (Exception ex) {
            if(tx != null) {
                tx.rollback();
            }
            result = false;
        } finally {
            session.close();
        }
        return result;
    }

    private boolean sendFmeEmail(Session session, GNotificationTemplate notificationTemplate, String templateDescription,
                                 boolean escalation, FmeRecord fmeRecord, TEmailOptions emailOptions, String rtype,
                                 String comments, Set<String> primaryLogins, Set<String> ccLogins,
                                 Map<String, String> emailByLogin, FmeTaskPlanDTO taskPlanRecord, boolean forApprovals) throws ExecutionException, InterruptedException {
        if (!primaryLogins.isEmpty() && !isNull(notificationTemplate)) {
            //Format assigned to
            String formattedWhoResp = "";
            Set<String> assignedToLogin = new HashSet<>();
            Map<String, String> assignedToEmailByLogin = new HashMap<>();
            Map<String, String> assignedNameByLogin = new HashMap<>();
            processRecipientIdForEmail(session, fmeRecord.getFmeWhoResp(), fmeRecord.getBusinessUnit(),
                    assignedToEmailByLogin, assignedToEmailByLogin,
                    new HashSet<>(), new HashSet<>(),
                    MODULE_NAME.FME, false, forApprovals);
            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
            //Format assigned to ends

            populateTemplateFieldsForFme(notificationTemplate, fmeRecord, comments, emailOptions, formattedWhoResp, taskPlanRecord);

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("FME", primaryLogins, true, escalation, fmeRecord.getBusinessUnit(), fmeRecord.getFmeWhoResp(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("FME", ccLogins, false, escalation, fmeRecord.getBusinessUnit(), fmeRecord.getFmeWhoResp(), rtype, notificationTemplate, emailByLogin);

            return sendCommonRecordEmail(notificationTemplate, templateDescription,
                    primaryLogins, ccLogins, emailByLogin,
                    "Failure Mode & Effects", fmeRecord.getFmeWhoResp(), rtype, fmeRecord.getFmenumber(),
                    emailOptions, escalation);
        } else {
            return true;
        }
    }

    private boolean sendRskEmail(Session session, GNotificationTemplate notificationTemplate, String templateDescription,
                                 boolean escalation, RskRecord rskRecord, TEmailOptions emailOptions, String rtype,
                                 String comments, Set<String> primaryLogins, Set<String> ccLogins,
                                 Map<String, String> emailByLogin, RskTaskPlanDTO taskPlanRecord, boolean forApprovals) throws ExecutionException, InterruptedException {
        if (!primaryLogins.isEmpty() && !isNull(notificationTemplate)) {
            //Format assigned to
            String formattedWhoResp = "";
            Set<String> assignedToLogin = new HashSet<>();
            Map<String, String> assignedToEmailByLogin = new HashMap<>();
            Map<String, String> assignedNameByLogin = new HashMap<>();
            processRecipientIdForEmail(session, rskRecord.getRskWhoResp(), rskRecord.getBusinessUnit(),
                    assignedToEmailByLogin, assignedToEmailByLogin,
                    new HashSet<>(), new HashSet<>(),
                    MODULE_NAME.RSK, false, forApprovals);
            formattedWhoResp = formatWhoResp(assignedToLogin, assignedToEmailByLogin, assignedNameByLogin);
            //Format assigned to ends

            populateTemplateFieldsForRsk(notificationTemplate, rskRecord, comments, emailOptions, formattedWhoResp, taskPlanRecord);

            //removing inactive logins from primary logins
            processInactiveLoginsForShowingLog("RSK", primaryLogins, true, escalation, rskRecord.getBusinessUnit(), rskRecord.getRskWhoResp(), rtype, notificationTemplate, emailByLogin);
            if (primaryLogins.isEmpty()) {
                return true;
            }

            //removing inactive logins from cc logins
            processInactiveLoginsForShowingLog("RSK", ccLogins, false, escalation, rskRecord.getBusinessUnit(), rskRecord.getRskWhoResp(), rtype, notificationTemplate, emailByLogin);

            return sendCommonRecordEmail(notificationTemplate, templateDescription,
                    primaryLogins, ccLogins, emailByLogin,
                    "Risk Management", rskRecord.getRskWhoResp(), rtype, rskRecord.getRsknumber(),
                    emailOptions, escalation);
        } else {
            return true;
        }
    }
    
    private boolean sendCommonRecordEmail(GNotificationTemplate notificationTemplate, String templateDescription,
                                          Set<String> primaryLogins, Set<String> ccLogins,
                                          Map<String, String> emailByLogin,
                                          String recordType, String whoResp, String recipientType, String moduleNumber,
                                          TEmailOptions emailOptions, boolean escalation) throws ExecutionException, InterruptedException {
        return sendCommonRecordEmail(null, notificationTemplate, templateDescription, primaryLogins, ccLogins, emailByLogin, recordType, whoResp, recipientType, moduleNumber, emailOptions, escalation);
    }

    private boolean sendCommonRecordEmail(Session session, GNotificationTemplate notificationTemplate, String templateDescription,
                                          Set<String> primaryLogins, Set<String> ccLogins,
                                          Map<String, String> emailByLogin,
                                          String recordType, String whoResp, String recipientType, String moduleNumber,
                                          TEmailOptions emailOptions, boolean escalation) throws ExecutionException, InterruptedException {

        String sep = System.lineSeparator();
        String primlog = StringHelper.getConcatenatedString(new ArrayList<String>(primaryLogins), sep);
        if (primlog.length() > 200) {
            primlog = primlog.substring(0, 197) + "...";
        }
        String cclog = StringHelper.getConcatenatedString(new ArrayList<String>(ccLogins), sep);
        if (cclog.length() > 1000) {
            cclog = cclog.substring(0, 997) + "...";
        }

        List<String> toEmails = primaryLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
        List<String> ccEmails = ccLogins.stream().map(e -> emailByLogin.get(e)).collect(Collectors.toList());
        final int limit = 255;
        StringBuilder sb1 = new StringBuilder(limit);
        StringBuilder sb2 = new StringBuilder(limit);
        boolean allFit = buildEmailStrings(toEmails, sb1, sb2, limit);

        String toEmails1 = sb1.toString();
        String toEmails2 = sb2.toString();

        sb1.setLength(0);
        sb2.setLength(0);
        boolean allFitCc = buildEmailStrings(ccEmails, sb1, sb2, limit);

        String ccEmails1 = sb1.toString();
        String ccEmails2 = sb2.toString();

        Date today = dateUtils.getCurrentUTCDate();


        String recipientCode = isNullorEmpty(whoResp) ? primlog : whoResp;

        GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, recipientCode, recipientType, primlog,
                cclog, toEmails1, toEmails2, ccEmails1, ccEmails2, today, escalation);
        
        if(session != null) {
            sendEmailAndInsertLogEmail(session, emailMsg,
                    today,
                    getEmailErrorTextHeader(templateDescription, recordType, moduleNumber, recipientCode),
                    getEmailSuccessfulMessage(templateDescription, recordType, moduleNumber, recipientCode),
                    emailOptions);
        } else {
            sendEmailAndInsertLogEmail(emailMsg,
                    today,
                    getEmailErrorTextHeader(templateDescription, recordType, moduleNumber, recipientCode),
                    getEmailSuccessfulMessage(templateDescription, recordType, moduleNumber, recipientCode),
                    emailOptions);
        }

        return allFit && allFitCc;
    }

    public void populateTemplateFieldsForFme(GNotificationTemplate template, FmeRecord fmeRecord, String comments,
                                             TEmailOptions emailOptions, String formattedWhoResp, FmeTaskPlanDTO taskPlanRecord) {

        if (template != null) {
            template.setContentText(populateFieldsForFme(template.getContentText(), fmeRecord, false, comments, emailOptions,
                    formattedWhoResp, taskPlanRecord));
            template.setSubject(populateFieldsForFme(template.getSubject(), fmeRecord, true, comments, emailOptions,
                    formattedWhoResp, taskPlanRecord));
            // to handle default notifications
            if ("SMTP_USERNAME".equals(template.getFromEmail())) {
                template.setFromEmail(emailOptions.smtpUserName);
            }
        }
    }

    public void populateTemplateFieldsForRsk(GNotificationTemplate template, RskRecord rskRecord, String comments,
                                             TEmailOptions emailOptions, String formattedWhoResp, RskTaskPlanDTO taskPlanRecord) {
        if (template != null) {
            template.setContentText(populateFieldsForRsk(template.getContentText(), rskRecord, false, comments, emailOptions,
                    formattedWhoResp, taskPlanRecord));
            template.setSubject(populateFieldsForRsk(template.getSubject(), rskRecord, true, comments, emailOptions,
                    formattedWhoResp, taskPlanRecord));
            // to handle default notifications
            if ("SMTP_USERNAME".equals(template.getFromEmail())) {
                template.setFromEmail(emailOptions.smtpUserName);
            }
        }
    }

    public String populateFieldsForFme(String text, FmeRecord fmeRecord, boolean forSubject, String comments,
                                       TEmailOptions emailOptions, String formattedWhoResp, FmeTaskPlanDTO taskPlanRecord) {

        if (text.contains(generateKeyForFields("Record Link"))) {
//            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
//                String recordLink = " <baseUrl>?state=app.failuremodeeffects" +
//                        ".fmeidentification&fmesn=<fmesn>&businessUnit=<businessUnit> ";
//                recordLink = recordLink.replace("<baseUrl>", emailOptions.smtpHttpEmailOverrideServer);
//                recordLink = recordLink.replace("<fmesn>", String.valueOf(fmeRecord.getFmesn()));
//                recordLink = recordLink.replace("<businessUnit>", fmeRecord.getBusinessUnit());
//                text = populateRecordLink(text, recordLink);
//            } else {
                text = text.replaceAll(generateKeyForFields(forSubject, "Record Link"), "");
//            }
        }
        text = text.replace(generateKeyForFields(forSubject, "FME Number"), fmeRecord.getFmenumber());
        text = text.replace(generateKeyForFields(forSubject, "FME Type"), fmeRecord.getFmeType());
        text = text.replace(generateKeyForFields(forSubject, "FME Status"), fmeRecord.getFmeStatus());
        text = text.replace(generateKeyForFields(forSubject, "Date Created"),
                sanitizeString(getDateString(fmeRecord.getFmeDateCreat())));
        text = text.replace(generateKeyForFields(forSubject, "Supplier Number"), sanitizeString(fmeRecord.getFmeSupplier()));
        String supplierName = "";
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(fmeRecord.getBusinessUnit());
        GVendor vendor = supplierDAO.getSupplier(fmeRecord.getFmeSupplier(), fmeRecord.getBusinessUnit(),
                businessUnit.getParentBu());
        if (vendor != null) {
            supplierName = vendor.getVName();
        }
        text = text.replace(generateKeyForFields(forSubject, "Supplier Name"), sanitizeString(supplierName));
        text = text.replace(generateKeyForFields(forSubject, "Part Number"), sanitizeString(fmeRecord.getFmePn()));
        text = text.replace(generateKeyForFields(forSubject, "PO Number"), sanitizeString(fmeRecord.getFmePo()));
        text = text.replace(generateKeyForFields(forSubject, "Project"), sanitizeString(fmeRecord.getFmeProject()));
        text = text.replace(generateKeyForFields(forSubject, "Owner"), sanitizeString(fmeRecord.getOwner()));
        text = text.replace(generateKeyForFields(forSubject, "Date Due"), getDateString(fmeRecord.getDueDate()));
        text = text.replace(generateKeyForFields(forSubject, "Date Extended"), getDateString(fmeRecord.getFmeExtension()));
        text = text.replace(generateKeyForFields(forSubject, "Date Modified"), getDateString(fmeRecord.getDateModified()));

        String whoModified = isNull(taskPlanRecord) ? fmeRecord.getWhoModified() : taskPlanRecord.getWhoModified();
        text = text.replace(generateKeyForFields(forSubject, "Who Modified"), sanitizeString(whoModified));
        text = text.replace(generateKeyForFields(forSubject, "Who Modified Details"), getLoginIdDetailsString(whoModified));

        text = text.replace(generateKeyForFields(forSubject, "FME Who Resp"), sanitizeString(fmeRecord.getFmeWhoResp()));
        text = text.replace(generateKeyForFields(forSubject, "FME Who Resp Details"), getLoginIdDetailsString(fmeRecord.getFmeWhoResp()));
        text = text.replace(generateKeyForFields(forSubject, "Task Item"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getItem() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Functions"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getFunctions() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Requirements"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getRequirements() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Failure Mode"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getFailureMode() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Effects"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getEffects() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Severity"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getSeverity() != null ? taskPlanRecord.getSeverity().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Class"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getKlass() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Causes"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getCauses() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Prevention Control"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getPreventionControl() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Occurrence"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getOccurrence() != null ? taskPlanRecord.getOccurrence().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Detection Control"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getDetectionControl() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Detection"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getDetection() != null ? taskPlanRecord.getDetection().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task CA Required"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getCaRequired() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task CA Number"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getCanumber() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task CA Status"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getCaStatus() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task RPN"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getRpn() != null ? taskPlanRecord.getRpn().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Action"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getAction() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Assigned To"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Assigned To Details"), getLoginIdDetailsString(taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Due Date"), getDateString(taskPlanRecord != null ? taskPlanRecord.getDateActionDue() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Date Extended"), getDateString(taskPlanRecord != null ? taskPlanRecord.getDateExtended() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Re-Evaluation Severity"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getReEvalSeverity() != null ? taskPlanRecord.getReEvalSeverity().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Re-Evaluation Occurrence"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getReEvalOccurrence() != null ? taskPlanRecord.getReEvalOccurrence().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Re-Evaluation Detection"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getReEvalDetection() != null ? taskPlanRecord.getReEvalDetection().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Next Escalation Due Date"), getDateString(taskPlanRecord != null ? taskPlanRecord.getNextEscDate() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Last Escalation ID"), getLoginIdDetailsString(taskPlanRecord != null ? taskPlanRecord.getLastEscLoginid() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Date Completed"), getDateString(taskPlanRecord != null ? taskPlanRecord.getDateCompleted() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Completed By"), getLoginIdDetailsString(taskPlanRecord != null ? taskPlanRecord.getCompletedBy() : null));

        text = text.replace(generateKeyForFields(forSubject, "Business Unit"), sanitizeString(fmeRecord.getBusinessUnit()));
        text = text.replace(generateKeyForFields(forSubject, "FME Summary"), sanitizeString(fmeRecord.getFmeSummary()));


        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields(forSubject, "AC_IDS.FIRSTNAME, LASTNAME, EMAIL"), formattedWhoResp);
            if (isNullorEmpty(comments)) {
                text = text.replace(generateKeyForFields(forSubject, "WITH_COMMENTS"), "without comment");
            } else {
                text = text.replace(generateKeyForFields(forSubject, "WITH_COMMENTS"), "with comment: " + comments);
            }
        }
        return text;
    }

    public String populateFieldsForRsk(String text, RskRecord rskRecord, boolean forSubject, String comments,
                                       TEmailOptions emailOptions, String formattedWhoResp, RskTaskPlanDTO taskPlanRecord) {

        if (text.contains(generateKeyForFields("Record Link"))) {
            if (emailOptions.smtpHttpEmailOverrideServer != null && !emailOptions.smtpHttpEmailOverrideServer.isEmpty()) {
                String recordLink = " <baseUrl>?state=app.riskmanagement.rskidentification&rsksn=<rsksn>&businessUnit=<businessUnit> ";
                recordLink = recordLink.replace("<baseUrl>", sanitizeRecordLink(emailOptions.smtpHttpEmailOverrideServer));
                recordLink = recordLink.replace("<rsksn>", String.valueOf(rskRecord.getRsksn()));
                recordLink = recordLink.replace("<businessUnit>", rskRecord.getBusinessUnit());
                text = populateRecordLink(text, recordLink);
            } else {
                text = text.replaceAll(generateKeyForFields(forSubject, "Record Link"), "");
            }
        }
        text = text.replace(generateKeyForFields(forSubject, "RSK Number"), rskRecord.getRsknumber());
        text = text.replace(generateKeyForFields(forSubject, "RSK Type"), rskRecord.getRskType());
        text = text.replace(generateKeyForFields(forSubject, "RSK Status"), rskRecord.getRskStatus());
        text = text.replace(generateKeyForFields(forSubject, "Date Created"),
                sanitizeString(getDateString(rskRecord.getRskDateCreat())));
        text = text.replace(generateKeyForFields(forSubject, "Supplier Number"), sanitizeString(rskRecord.getRskSupplier()));
        String supplierName = "";
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(rskRecord.getBusinessUnit());
        GVendor vendor = supplierDAO.getSupplier(rskRecord.getRskSupplier(), rskRecord.getBusinessUnit(),
                businessUnit.getParentBu());
        if (vendor != null) {
            supplierName = vendor.getVName();
        }
        text = text.replace(generateKeyForFields(forSubject, "Supplier Name"), sanitizeString(supplierName));
        text = text.replace(generateKeyForFields(forSubject, "Part Number"), sanitizeString(rskRecord.getRskPn()));
        text = text.replace(generateKeyForFields(forSubject, "PO Number"), sanitizeString(rskRecord.getRskPo()));
        text = text.replace(generateKeyForFields(forSubject, "Project"), sanitizeString(rskRecord.getRskProject()));
        text = text.replace(generateKeyForFields(forSubject, "Owner"), sanitizeString(rskRecord.getOwner()));
        text = text.replace(generateKeyForFields(forSubject, "RSK Date Due"), getDateString(rskRecord.getDueDate()));
        text = text.replace(generateKeyForFields(forSubject, "Date Extended"), getDateString(rskRecord.getRskExtension()));
        text = text.replace(generateKeyForFields(forSubject, "Date Modified"), getDateString(rskRecord.getDateModified()));
        text = text.replace(generateKeyForFields(forSubject, "DATE_MODIFIED"), getDateString(rskRecord.getDateModified()));

        String whoModified = isNull(taskPlanRecord) ? rskRecord.getWhoModified() : taskPlanRecord.getWhoModified();
        text = text.replace(generateKeyForFields(forSubject, "Revised By"), sanitizeString(whoModified));
        text = text.replace(generateKeyForFields(forSubject, "Revised By Details"), getLoginIdDetailsString(whoModified));

        text = text.replace(generateKeyForFields(forSubject, "RSK Who Resp"), sanitizeString(rskRecord.getRskWhoResp()));
        text = text.replace(generateKeyForFields(forSubject, "RSK Who Resp Details"), getLoginIdDetailsString(rskRecord.getRskWhoResp()));
        text = text.replace(generateKeyForFields(forSubject, "Task Risk"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getRisk() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Potential Areas Of Impact"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getPtAreasOfImp() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Severity"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getSeverity() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Likelihood"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getLikelihood() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task CA Required"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getCaRequired() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task CA Number"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getCaNumber() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task CA Status"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getCaStatus() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Impact"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getRiskImpact() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Risk Ratio"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getRiskRatio() != null ? taskPlanRecord.getRiskRatio().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Action"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getAction() : null));
        text = text.replace(generateKeyForFields(forSubject, "Assign To"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null));
        text = text.replace(generateKeyForFields(forSubject, "Assign To Details"), getLoginIdDetailsString(taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Date Due"), getDateString(taskPlanRecord != null ? taskPlanRecord.getDateActionDue() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Date Extended"), getDateString(taskPlanRecord != null ? taskPlanRecord.getDateExtended() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Re-Evaluation Severity"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getReEvalSeverity() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Re-Evaluation Likelihood"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getReEvalLikelihood() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Re-Evaluation Impact"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getReEvalRiskImpact() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Re-Evaluation Risk Ratio"), sanitizeString(taskPlanRecord != null ? (taskPlanRecord.getReEvalRiskRatio() != null ? taskPlanRecord.getReEvalRiskRatio().toString() : null) : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Next Escalation Due Date"), getDateString(taskPlanRecord != null ? taskPlanRecord.getNextEscDate() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Last Escalation ID"), getLoginIdDetailsString(taskPlanRecord != null ? taskPlanRecord.getLastEscLoginid() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Date Completed"), getDateString(taskPlanRecord != null ? taskPlanRecord.getDateCompleted() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Completed By"), getLoginIdDetailsString(taskPlanRecord != null ? taskPlanRecord.getCompletedBy() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Item"), sanitizeString(taskPlanRecord != null && taskPlanRecord.getTaskSequence() != null ? taskPlanRecord.getTaskSequence().toString() : null));
        text = text.replace(generateKeyForFields(forSubject, "Business Unit"), sanitizeString(rskRecord.getBusinessUnit()));
        text = text.replace(generateKeyForFields(forSubject, "RSK Summary"), sanitizeString(rskRecord.getRskSummary()));
        text = text.replace(generateKeyForFields(forSubject, "Task_Description"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getRisk() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Code"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getItem() : null));

        //for older template
        text = text.replace(generateKeyForFields(forSubject, "Date Due"), getDateString(rskRecord.getDueDate()));
        text = text.replace(generateKeyForFields(forSubject, "Who Modified"), sanitizeString(whoModified));
        text = text.replace(generateKeyForFields(forSubject, "Who Modified Details"), getLoginIdDetailsString(whoModified));
        text = text.replace(generateKeyForFields(forSubject, "Task Assigned To"), sanitizeString(taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null));
        text = text.replace(generateKeyForFields(forSubject, "Task Assigned To Details"), getLoginIdDetailsString(taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null));



        if (!forSubject) {
            // Extra fields to support default Notifications
            text = text.replace(generateKeyForFields(forSubject, "AC_IDS.FIRSTNAME, LASTNAME, EMAIL"), formattedWhoResp);
            if (isNullorEmpty(comments)) {
                text = text.replace(generateKeyForFields(forSubject, "WITH_COMMENTS"), "without comment");
            } else {
                text = text.replace(generateKeyForFields(forSubject, "WITH_COMMENTS"), "with comment: " + comments);
            }
        }
        return text;
    }

    public String populateFieldsForTCMInventoryMaster(String text, TCMInventoryRecordDTO inventoryRecordDTO, boolean forSubject) {
        SimpleDateFormat formatter = new SimpleDateFormat("dd MMM yyyy");
        
        if (!StringUtils.isBlank(inventoryRecordDTO.getInventoryItemNumber())) {
            text = text.replace(generateKeyForFields(forSubject, "Inventory Item Number"), sanitizeString(inventoryRecordDTO.getInventoryItemNumber()));
        }
        if (!StringUtils.isBlank(inventoryRecordDTO.getPartNumber())) {
            text = text.replace(generateKeyForFields(forSubject, "Part Number"), sanitizeString(inventoryRecordDTO.getPartNumber()));
        }
        if (inventoryRecordDTO.getShelfLifeExpirationDate() != null) {
            text = text.replace(generateKeyForFields(forSubject, "Shelf Life Expiration Date"), sanitizeString(formatter.format(inventoryRecordDTO.getShelfLifeExpirationDate())));
        }
        if (!StringUtils.isBlank(inventoryRecordDTO.getWorkOrder())) {
            text = text.replace(generateKeyForFields(forSubject, "Work Order"), sanitizeString(inventoryRecordDTO.getWorkOrder()));
        }
        
        return text;
    }

    public String populateFieldsForTCMViewTransaction(String text, ViewTransactionDTO viewTransactionDTO, boolean forSubject) {
        SimpleDateFormat formatter = new SimpleDateFormat("dd MMM yyyy");
        
        if (!StringUtils.isBlank(viewTransactionDTO.getInventoryItemNumber())) {
            text = text.replace(generateKeyForFields(forSubject, "Inventory Item Number"), sanitizeString(viewTransactionDTO.getInventoryItemNumber()));
        }
        if (viewTransactionDTO.getShelfLifeExpirationDate() != null) {
            text = text.replace(generateKeyForFields(forSubject, "Shelf Life Expiration Date"), sanitizeString(formatter.format(viewTransactionDTO.getShelfLifeExpirationDate())));
        }
        if (viewTransactionDTO.getRoomTemperatureExpirationDate() != null) {
            text = text.replace(generateKeyForFields(forSubject, "Room Temperature Expiration Date"), sanitizeString(formatter.format(viewTransactionDTO.getRoomTemperatureExpirationDate())));
        }

        return text;
    }

    public String populateFieldsForTCMViewAllocation(String text, ViewAllocationDTO viewAllocationDTO, boolean forSubject) {
        SimpleDateFormat formatter = new SimpleDateFormat("dd MMM yyyy");
        
        if (!StringUtils.isBlank(viewAllocationDTO.getWorkOrder())) {
            text = text.replace(generateKeyForFields(forSubject, "Work Order"), sanitizeString(viewAllocationDTO.getWorkOrder()));
        }
        if (!StringUtils.isBlank(viewAllocationDTO.getInventoryItemNumber())) {
            text = text.replace(generateKeyForFields(forSubject, "Inventory Item Number"), sanitizeString(viewAllocationDTO.getInventoryItemNumber()));
        }
        if (viewAllocationDTO.getShelfLifeExpirationDate() != null) {
            text = text.replace(generateKeyForFields(forSubject, "Shelf Life Expiration Date"), sanitizeString(formatter.format(viewAllocationDTO.getShelfLifeExpirationDate())));
        }
        if (viewAllocationDTO.getRoomTemperatureExpirationDate() != null) {
            text = text.replace(generateKeyForFields(forSubject, "Room Temperature Expiration Date"), sanitizeString(formatter.format(viewAllocationDTO.getRoomTemperatureExpirationDate())));
        }

        return text;
    }

    public String populateFieldsForShopFloor(String text, SFEWorkOrderDTO sfeWorkOrderDTO, boolean forSubject, 
                                             boolean excludeOperation, boolean excludeMaterial) {
        SimpleDateFormat formatter = new SimpleDateFormat("dd MMM yyyy");
        
        if (!StringUtils.isBlank(sfeWorkOrderDTO.getWorkOrder())) {
            text = text.replace(generateKeyForFields(forSubject, "Work Order"), sanitizeString(sfeWorkOrderDTO.getWorkOrder()));
        }
        if (!StringUtils.isBlank(sfeWorkOrderDTO.getWorkCenter())) {
            text = text.replace(generateKeyForFields(forSubject, "Work Center"), sanitizeString(sfeWorkOrderDTO.getWorkCenter()));
        }
        if (!StringUtils.isBlank(sfeWorkOrderDTO.getOperationCode())) {
            text = text.replace(generateKeyForFields(forSubject, "Operation Code"), excludeOperation ? "" : sanitizeString(sfeWorkOrderDTO.getOperationCode()));
        }
        if (sfeWorkOrderDTO.getStepOrder() != 0) {
            text = text.replace(generateKeyForFields(forSubject, "Step Order"), excludeOperation ? "" : String.valueOf(sfeWorkOrderDTO.getStepOrder()));
        }
        if (!StringUtils.isBlank(sfeWorkOrderDTO.getInventoryItemNumber())) {
            text = text.replace(generateKeyForFields(forSubject, "Inventory Item Number"), excludeMaterial ? "" : sanitizeString(sfeWorkOrderDTO.getInventoryItemNumber()));
        }
        if (sfeWorkOrderDTO.getShelfLifeExpirationDate() != null) {
            text = text.replace(generateKeyForFields(forSubject, "Shelf Life Expiration Date"), excludeMaterial ? "" : sanitizeString(formatter.format(sfeWorkOrderDTO.getShelfLifeExpirationDate())));
        }
        if (sfeWorkOrderDTO.getRoomTemperatureExpirationDate() != null) {
            text = text.replace(generateKeyForFields(forSubject, "Room Temperature Expiration Date"), excludeMaterial ? "" : sanitizeString(formatter.format(sfeWorkOrderDTO.getRoomTemperatureExpirationDate())));
        }

        return text;
    }
    
    public void populateTemplateFieldsForTCMInventoryMaster(GNotificationTemplate template, TCMInventoryRecordDTO inventoryRecordDTO, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForTCMInventoryMaster(template.getContentText(), inventoryRecordDTO, false));
        template.setSubject(populateFieldsForTCMInventoryMaster(template.getSubject(), inventoryRecordDTO, true));
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public void populateTemplateFieldsForTCMViewTransaction(GNotificationTemplate template, ViewTransactionDTO viewTransactionDTO, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForTCMViewTransaction(template.getContentText(), viewTransactionDTO, false));
        template.setSubject(populateFieldsForTCMViewTransaction(template.getSubject(), viewTransactionDTO, true));
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public void populateTemplateFieldsForTCMViewAllocation(GNotificationTemplate template, ViewAllocationDTO viewAllocationDTO, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForTCMViewAllocation(template.getContentText(), viewAllocationDTO, false));
        template.setSubject(populateFieldsForTCMViewAllocation(template.getSubject(), viewAllocationDTO, true));
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public void populateTemplateFieldsForShopFloor(GNotificationTemplate template, SFEWorkOrderDTO sfeWorkOrderDTO, boolean excludeOperation, boolean excludeMaterial, TEmailOptions emailOptions) {
        template.setContentText(populateFieldsForShopFloor(template.getContentText(), sfeWorkOrderDTO, false, excludeOperation, excludeMaterial));
        template.setSubject(populateFieldsForShopFloor(template.getSubject(), sfeWorkOrderDTO, true, excludeOperation, excludeOperation));
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }
    
    private GNotificationTemplate getTemplateNotFound (String businessUnit) {
        GNotificationTemplate notificationTemplate = new GNotificationTemplate();
        notificationTemplate.setBusinessUnit(businessUnit);
        notificationTemplate.setContent("");
        notificationTemplate.setContentText("");
        notificationTemplate.setFromEmail("SMTP_USERNAME");
        notificationTemplate.setModuleType("CONDITIONAL_FORMAT");
        notificationTemplate.setSubject("Conditional Format Warning Notification");
        notificationTemplate.setDescription("Template Not Found");
        
        return notificationTemplate;
    }

    public Boolean writeEmailRecordForInventoryMasterConditionalFormat(TCMInventoryRecordDTO inventoryRecordDTO, ConditionalFormat conditionalFormat, String toLoginId) throws Exception {
        Boolean response = false;

        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(inventoryRecordDTO.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        }
        
        String templateDescription = conditionalFormat.getNotifiTemplt();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(EnumTypes.COMMON_BUSINESS_UNITS.UNSPECIFIC_BU.getValue()); //hard coded bu of "???" as conditional-format notification template is not bu specific
        GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription, 
                EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE.getValue(), businessUnitList);
        if (notificationTemplate == null) {
            notificationTemplate = getTemplateNotFound(inventoryRecordDTO.getBusinessUnit());
        }
        populateTemplateFieldsForTCMInventoryMaster(notificationTemplate, inventoryRecordDTO, emailOptions);
        
        Date today = dateUtils.getCurrentUTCDate();
        List<String> toEmails = new ArrayList<>();
        AcIds acIds = businessUnitDAO.getAcIds(toLoginId);
        if (acIds != null && acIds.getEmail() != null && !acIds.getEmail().trim().isEmpty()) {
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, false);
            emailMsg.setMessageType(conditionalFormat.getModuleType());
            Future<Boolean> emailSendingFuture = sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()),
                    getEmailSuccessfulMessage(templateDescription, "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()), emailOptions);
            response = emailSendingFuture.get();
        }
        
        return response;
    }

    public Boolean writeEmailRecordForViewTransactionConditionalFormat(ViewTransactionDTO viewTransactionDTO, ConditionalFormat conditionalFormat, String toLoginId) throws Exception {
        Boolean response = false;

        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(viewTransactionDTO.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        }

        String templateDescription = conditionalFormat.getNotifiTemplt();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(EnumTypes.COMMON_BUSINESS_UNITS.UNSPECIFIC_BU.getValue()); //hard coded bu of "???" as conditional-format notification template is not bu specific
        GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription,
                EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE.getValue(), businessUnitList);
        if (notificationTemplate == null) {
            notificationTemplate = getTemplateNotFound(viewTransactionDTO.getBusinessUnit());
        }
        populateTemplateFieldsForTCMViewTransaction(notificationTemplate, viewTransactionDTO, emailOptions);

        Date today = dateUtils.getCurrentUTCDate();
        List<String> toEmails = new ArrayList<>();
        AcIds acIds = businessUnitDAO.getAcIds(toLoginId);
        if (acIds != null && acIds.getEmail() != null && !acIds.getEmail().trim().isEmpty()) {
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, false);
            emailMsg.setMessageType(conditionalFormat.getModuleType());
            Future<Boolean> emailSendingFuture = sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()),
                    getEmailSuccessfulMessage(templateDescription, "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()), emailOptions);
            response = emailSendingFuture.get();
        }
        
        return response;
    }

    public Boolean writeEmailRecordForViewAllocationConditionalFormat(ViewAllocationDTO viewAllocationDTO, ConditionalFormat conditionalFormat, String toLoginId) throws Exception {
        Boolean response = false;

        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(viewAllocationDTO.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");

        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            TEmailOptions emailOptions = agentInfo.getAgentOptions().tEmailOptions;


            String templateDescription = conditionalFormat.getNotifiTemplt();
            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(EnumTypes.COMMON_BUSINESS_UNITS.UNSPECIFIC_BU.getValue()); //hard coded bu of "???" as conditional-format notification template is not bu specific
            GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription,
                    EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE.getValue(), businessUnitList);
            if (notificationTemplate == null) {
                notificationTemplate = getTemplateNotFound(viewAllocationDTO.getBusinessUnit());
            }
            populateTemplateFieldsForTCMViewAllocation(notificationTemplate, viewAllocationDTO, emailOptions);

            Date today = dateUtils.getCurrentUTCDate();
            List<String> toEmails = new ArrayList<>();
            AcIds acIds = businessUnitDAO.getAcIds(toLoginId);
            if (acIds != null && acIds.getEmail() != null && acIds.getEmail() != null && !acIds.getEmail().trim().isEmpty()) {
                toEmails.add(acIds.getEmail());
                GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, false);
                emailMsg.setMessageType(conditionalFormat.getModuleType());
                Future<Boolean> emailSendingFuture = sendEmailAndInsertLogEmail(emailMsg, today,
                        getEmailErrorTextHeader(templateDescription, "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()),
                        getEmailSuccessfulMessage(templateDescription, "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()), emailOptions);
                response = emailSendingFuture.get();
            }
        }
        
        return response;
    }

    public Boolean writeEmailRecordForFleetManagementConditionalFormat(List<SnAllLogEventInfoDTO> recordList, ConditionalFormat conditionalFormat, String toLoginId, String businessUnit) throws Exception {
        Boolean response = false;
        AcIds ownerAcId = businessUnitDAO.getAcIds(conditionalFormat.getOwnerId());

        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(businessUnit, "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        }

        List<String> buList = new ArrayList<>();
        if (ownerAcId != null) {
            buList.add(ownerAcId.getDfltBusinessUnit());
        }

        SnSetupDTO snSetup = snSetupDAO.getSnSetup(ownerAcId.getDfltBusinessUnit());
        if (isNull(snSetup)) {
            return false;
        }

        if (isNullorEmpty(snSetup.getIntervalWarningTemplate())) {
            return false;
        }

        GNotificationTemplate notificationTemplateDb =
                notificationTemplateDAO.getNotificationTemplate(snSetup.getIntervalWarningTemplate(), "FM", buList);
        GNotificationTemplate notificationTemplate = new GNotificationTemplate();
        if (notificationTemplateDb != null) {
            BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
        } else {
            return false;
        }

        String originalText = notificationTemplate.getContentText();

        StringBuilder allText = new StringBuilder();
        boolean firstText = true;

        for(SnAllLogEventInfoDTO record : recordList) {
            if (!firstText) {
                allText.append("<br\\><br\\><br\\><br\\>**************<br\\><br\\><br\\><br\\>\n");
            }

            firstText = false;
            String text = originalText;

            if (!isNullorEmpty(record.getPartNumber()) && !record.getPartNumber().trim().isEmpty()) {
                text = text.replaceAll(generateKeyForFields(false, "Part Number"), sanitizeString(record.getPartNumber()));
            }
            if (!isNullorEmpty(record.getSerialNumber()) && !record.getSerialNumber().trim().isEmpty()) {
                text = text.replaceAll(generateKeyForFields(false, "Serial Number"), sanitizeString(record.getSerialNumber()));
            }
            if (!isNull(record.getHoursWarnAt())) {
                text = text.replaceAll(generateKeyForFields(false, "Interval Hours Warn"), record.getHoursWarnAt().toString());
            }
            if (!isNull(record.getCurrentIntervalHours())) {
                text = text.replaceAll(generateKeyForFields(false, "Interval Current Hours"), record.getCurrentIntervalHours().toString());
            }
            if (!isNull(record.getHoursLifeLimitWarnAt())) {
                text = text.replaceAll(generateKeyForFields(false, "Life Limit Hours Warn"), record.getHoursLifeLimitWarnAt().toString());
            }
            if (!isNull(record.getHoursLifeLimit())) {
                text = text.replaceAll(generateKeyForFields(false, "Life Limit Hours"), record.getHoursLifeLimit().toString());
            }
            if (!isNull(record.getTotalIntervalHours())) {
                text = text.replaceAll(generateKeyForFields(false, "Total Hours"), record.getTotalIntervalHours().toString());
            }
            if (!isNull(record.getUseWarnAt())) {
                text = text.replaceAll(generateKeyForFields(false, "Interval Use Warn"), record.getUseWarnAt().toString());
            }
            if (!isNull(record.getCurrentIntervalUse())) {
                text = text.replaceAll(generateKeyForFields(false, "Interval Current Use"), record.getCurrentIntervalUse().toString());
            }
            if (!isNull(record.getUseLifeLimitWarnAt())) {
                text = text.replaceAll(generateKeyForFields(false, "Life Limit Use Warn"), record.getUseLifeLimitWarnAt().toString());
            }
            if (!isNull(record.getUseLifeLimit())) {
                text = text.replaceAll(generateKeyForFields(false, "Life Limit Use"), record.getUseLifeLimit().toString());
            }
            if (!isNull(record.getTotalIntervalUse())) {
                text = text.replaceAll(generateKeyForFields(false, "Total Use"), record.getTotalIntervalUse().toString());
            }
            if (!isNullorEmpty(record.getSegmentName()) && !record.getSegmentName().trim().isEmpty()) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Name"), sanitizeString(record.getSegmentName()));
            }
            if (!isNullorEmpty(record.getSegmentType()) && !record.getSegmentType().trim().isEmpty()) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Type"), sanitizeString(record.getSegmentType()));
            }
            if (!isNullorEmpty(record.getSegmentStyle()) && !record.getSegmentStyle().trim().isEmpty()) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Style"), sanitizeString(record.getSegmentStyle()));
            }
            if (!isNull(record.getSegIntervalHoursWarn())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Interval Hours Warn"), record.getSegIntervalHoursWarn().toString());
            }
            if (!isNull(record.getSegCurrentHours())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Interval Current Hours"), record.getSegCurrentHours().toString());
            }
            if (!isNull(record.getSegLifeLimitHours())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Life Limit Hours Warn"), record.getSegLifeLimitHours().toString());
            }
            if (!isNull(record.getSegLifeHoursWarn())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Life Limit Hours"), record.getSegLifeHoursWarn().toString());
            }
            if (!isNull(record.getSegTotalHours())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Total Hours"), record.getSegTotalHours().toString());
            }
            if (!isNull(record.getSegIntervalUseWarn())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Interval Use Warn"), record.getSegIntervalUseWarn().toString());
            }
            if (!isNull(record.getSegCurrentUse())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Interval Current Use"), record.getSegCurrentUse().toString());
            }
            if (!isNull(record.getSegLifeLimitUse())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Life Limit Use Warn"), record.getSegLifeLimitUse().toString());
            }
            if (!isNull(record.getSegLifeUseWarn())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Life Limit Use"), record.getSegLifeUseWarn().toString());
            }
            if (!isNull(record.getSegTotalUse())) {
                text = text.replaceAll(generateKeyForFields(false, "Segment Total Use"), record.getSegTotalUse().toString());
            }

            Date now = dateUtils.getCurrentUTCDate();

            if (!isNull(userInfo)) {
                UserTimeZoneInfo timeZoneInfo = userInfo.getTimeZoneInfo();
                if (timeZoneInfo != null && timeZoneInfo.getTimeZone() != null) {
                    now = dateUtils.convertTimeZone(now, "UTC", timeZoneInfo.getTimeZone());
                }
            }

            String formattedDate = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").format(now);

            text = text.replaceAll(generateKeyForFields(false, "Sysdate"), formattedDate);
            text = text.replaceAll(generateKeyForFields(false, "Current User"), userInfo.getLoginId());

            allText.append(text);
        }

        notificationTemplate.setContentText(allText.toString());

        Date today = dateUtils.getCurrentUTCDate();
        List<String> toEmails = new ArrayList<>();
        AcIds acIds = businessUnitDAO.getAcIds(toLoginId);
        if (acIds != null && acIds.getEmail() != null && acIds.getEmail() != null && !acIds.getEmail().trim().isEmpty()) {
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, false);
            emailMsg.setMessageType(conditionalFormat.getModuleType());
            Future<Boolean> emailSendingFuture = sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(conditionalFormat.getModuleType(), "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()),
                    getEmailSuccessfulMessage(conditionalFormat.getModuleType(), "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()),
                    emailOptions);
            response = emailSendingFuture.get();
        }

        return response;
    }

    public Boolean writeEmailRecordForShopFloorConditionalFormat(SFEWorkOrderDTO sfeWorkOrderDTO, ConditionalFormat conditionalFormat, String toLoginId,
                                                                 boolean excludeOperation, boolean excludeMaterial) throws Exception {
        Boolean response = false;

        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(sfeWorkOrderDTO.getBusinessUnit(), "CRONS", "EMAIL", "CRONS");
        GBusinessUnit businessUnitRecord = businessUnitDAO.getMaxRevBusinessUnit(sfeWorkOrderDTO.getBusinessUnit());
        if (agentInfo == null || !"T".equals(agentInfo.getEnableAgent()) ||
                businessUnitRecord == null || businessUnitRecord.getgBusinessUnitExt() == null ||
                !"T".equals(businessUnitRecord.getgBusinessUnitExt().getEnableEmailAgent())) {
            return false;
        }
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        }

        String templateDescription = conditionalFormat.getNotifiTemplt();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(EnumTypes.COMMON_BUSINESS_UNITS.UNSPECIFIC_BU.getValue()); //hard coded bu of "???" as conditional-format notification template is not bu specific
        GNotificationTemplate notificationTemplate = notificationTemplateDAO.getNotificationTemplate(templateDescription,
                EnumTypes.CONDITIONAL_FORMAT_MODULE_NAMES.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE.getValue(), businessUnitList);
        if (notificationTemplate == null) {
            notificationTemplate = getTemplateNotFound(sfeWorkOrderDTO.getBusinessUnit());
        }
        populateTemplateFieldsForShopFloor(notificationTemplate, sfeWorkOrderDTO, excludeOperation, excludeMaterial, emailOptions);

        Date today = dateUtils.getCurrentUTCDate();
        List<String> toEmails = new ArrayList<>();
        AcIds acIds = businessUnitDAO.getAcIds(toLoginId);
        if (acIds != null && acIds.getEmail() != null && !acIds.getEmail().trim().isEmpty()) {
            toEmails.add(acIds.getEmail());
            GEmailMsgWeb emailMsg = createEmailMsgWeb(notificationTemplate, acIds, toEmails, today, false);
            emailMsg.setBusinessUnit(sfeWorkOrderDTO.getBusinessUnit());
            emailMsg.setMessageType(conditionalFormat.getModuleType());
            Future<Boolean> emailSendingFuture = sendEmailAndInsertLogEmail(emailMsg, today,
                    getEmailErrorTextHeader(templateDescription, "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()),
                    getEmailSuccessfulMessage(templateDescription, "Conditional Format", conditionalFormat.getFormatName(), acIds.getLoginid()),
                    emailOptions);
            response = emailSendingFuture.get();
        }
        
        return response;
    }

    public Pair<Boolean,Set<String>> writeEmailRecordForCm(Session session, CmRecord cmRecord, String templateDescription, String comments,
                                                            String toId, String ccLoginId, boolean escalation,
                                                            boolean isTaskAssignee, CmTaskPlan taskPlanRecord,  boolean forApprovals) throws Exception {
        boolean result;
        String taskAssignedTo = taskPlanRecord != null ? taskPlanRecord.getAssignTo() : null;
        Pair<Boolean,Set<String>> response = new Pair<>(true, new HashSet<>());
        if (cmRecord != null) {
            if (templateDescription == null || templateDescription.isEmpty()) {
                templateDescription = escalation ? "Default CM Escalation Template" :
                        (isTaskAssignee? "Default CM Task Plan Template" : "Default CM Notification Template");
            }
            TEmailOptions emailOptions = this.getEmailOptions(session, cmRecord.getBusinessUnit());

            List<String> businessUnitList = new ArrayList<>();
            businessUnitList.add(cmRecord.getBusinessUnit());

            GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(session,
                    templateDescription, "CM", businessUnitList);
            GNotificationTemplate notificationTemplate = new GNotificationTemplate();
            if (notificationTemplateDb != null) {
                BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
            } else {
                notificationTemplate.setBusinessUnit(cmRecord.getBusinessUnit());
                notificationTemplate.setContent("");
                notificationTemplate.setContentText("");
                notificationTemplate.setFromEmail("SMTP_USERNAME");
                notificationTemplate.setModuleType("CM");
                notificationTemplate.setSubject(escalation ? "CM Escalation" : "CM Notification");
                notificationTemplate.setDescription("Template Not Found");
            }

            Map<String, String> emailByLogin = new HashMap<>();
            Map<String, String> nameByLogin = new HashMap<>();
            Set<String> primaryLogins = new HashSet<>();
            Set<String> ccLogins = new HashSet<>();

            if (StringUtils.isEmpty(toId)) {
                toId = cmRecord.getCmWhoResp();
            }
            String rtype = processRecipientIdForEmail(session, toId, cmRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.CM, false, forApprovals);
            if ("U".equals(rtype) && escalation && !updateCCForEscalation(session, ccLogins, !isTaskAssignee ? cmRecord.getCmWhoResp() : taskAssignedTo,
                    toId, cmRecord.getBusinessUnit(), emailByLogin, nameByLogin, null, 0, MODULE_NAME.CM)) {
                return response;
            }

            if (!toId.equals(cmRecord.getCmWhoResp()) && !escalation && !isTaskAssignee) {
                toId = cmRecord.getCmWhoResp();
                rtype = processRecipientIdForEmail(session, toId, cmRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.CM, false, forApprovals);
            }

            if (StringUtils.isNotEmpty(ccLoginId)) {
                processRecipientIdForEmail(session, ccLoginId, cmRecord.getBusinessUnit(), emailByLogin, nameByLogin, primaryLogins, ccLogins, MODULE_NAME.CM, true, forApprovals);
            }

            ccLogins.removeAll(primaryLogins);

            String userLogin = "";
            try {
                userLogin = userInfo.getLoginId();
            } catch (Exception ex) {
                // will arrive here if coming from cron job, as there is no userInfo object
            }

            primaryLogins.remove(userLogin);
            ccLogins.remove(userLogin);

            if (primaryLogins.isEmpty() && !ccLogins.isEmpty() && !isNullorEmpty(userLogin)) {
                primaryLogins.add(userLogin);
            }

            String sep = System.lineSeparator();

            if (isTaskAssignee) {
                notificationTemplate.setContentText(
                        notificationTemplate.getContentText() + sep + sep + "<b style='color: red;'>Note: You are receiving this " +
                                "email because one or more tasks have been assigned to you. Please review the document for further details.<b>");
            }

            result = sendCmEmail(session, notificationTemplate, templateDescription,
                    escalation, cmRecord, emailOptions, rtype,
                    comments, primaryLogins, ccLogins, emailByLogin, taskPlanRecord, forApprovals);
            response = new Pair<>(result, primaryLogins);
        }
        session.flush();
        return response;
    }

    @Transactional
    public EmailResponseDTO writeEmailRecordForCmEscalation(CmRecord cmRecord, String templateDescription, String comments,
                                                             boolean isTaskAssignee, CmTaskPlan taskPlanRecord) throws Exception {

        boolean isEmailSent = false;
        EmailResponseDTO emailResponse = new EmailResponseDTO();
        emailResponse.setSentSuccess(false);
        AcIds acIds = null;
        String toId = "";
        String lastEscLoginid = (isTaskAssignee) ? taskPlanRecord.getLastEscLoginid() : cmRecord.getLastEscLoginid();

        if (!isNullorEmpty(lastEscLoginid)) {
            AcIdsBum acIdsBums = businessUnitDAO.getAcIdsBum(lastEscLoginid, cmRecord.getBusinessUnit());
            if (acIdsBums != null) {
                toId = acIdsBums.getSupervisor();
            }
        } else {
            toId = (isTaskAssignee) ? taskPlanRecord.getAssignTo() : cmRecord.getCmWhoResp();
        }

        Session session = sessionFactory.getCurrentSession();
        if (!isNullorEmpty(toId)) {
            List<String> buList = businessUnitService.getBusinessUnitList(cmRecord.getBusinessUnit());
            if(isInActiveApprovalGroups(toId, buList)) {
                isEmailSent = false;
                showErrorLogForInactiveApprovalGroups("CM", toId, true, cmRecord.getBusinessUnit(), cmRecord.getCmWhoResp(), "G");
            } else {
                isEmailSent = writeEmailRecordForCm(session, cmRecord, templateDescription, comments,
                        toId, null, true,
                        isTaskAssignee, taskPlanRecord, false).getLeft();
            }
        } else {
            emailResponse.setSupervisorNotFound(true);
        }
        if(!isNullorEmpty(toId) && !TipUtils.isApprovalGroup(toId)) {
            acIds = businessUnitDAO.getAcIds(session, toId);
        }
        if (isEmailSent) {
            emailResponse.setLastSuccessfulSentId(acIds);
            emailResponse.setSentSuccess(true);
        }

        return emailResponse;
    }

    @Transactional
    public Pair<Boolean,Set<String>> writeEmailRecordForSfeWoOperationSteps(SfeWoOpStepNotificationDTO sfeNotificationDTO, String toId,
                                                       String templateDescription, String businessUnit, String module,
                                                       String recordType, String recordNumber, boolean escalation, Session session) throws Exception {

        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(session, businessUnit, "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        }

        GNotificationTemplate notificationTemplateDb = notificationTemplateDAO.getNotificationTemplate(
                session, templateDescription, module, Arrays.asList(businessUnit));
        GNotificationTemplate notificationTemplate = new GNotificationTemplate();
        if (notificationTemplateDb != null) {
            BeanUtils.copyProperties(notificationTemplateDb, notificationTemplate);
        } else {
            notificationTemplate.setBusinessUnit(sfeNotificationDTO.getBusinessUnit());
            notificationTemplate.setContent("");
            notificationTemplate.setContentText("");
            notificationTemplate.setFromEmail("SMTP_USERNAME");
            notificationTemplate.setModuleType("SFE");
            notificationTemplate.setSubject(templateDescription);
            notificationTemplate.setDescription("Template Not Found");
        }

        populateTemplateFieldsForSfeWoOpSteps(notificationTemplate, sfeNotificationDTO, emailOptions);

        return sendEmailRecordForSfeWoOperationSteps( notificationTemplate, businessUnit, toId, MODULE_NAME.SFE,
                recordType, recordNumber, emailOptions, escalation, session);
    }

    public void populateTemplateFieldsForSfeWoOpSteps(GNotificationTemplate template, SfeWoOpStepNotificationDTO sfeNotificationDTO,
                                                      TEmailOptions emailOptions) {
        template.setContentText(populateTemplateFieldsForSfeWoOpSteps(template.getContentText(), sfeNotificationDTO, false));
        template.setSubject(populateTemplateFieldsForSfeWoOpSteps(template.getSubject(), sfeNotificationDTO, true));
        if ("SMTP_USERNAME".equals(template.getFromEmail())) {
            template.setFromEmail(emailOptions.smtpUserName);
        }
    }

    public String populateTemplateFieldsForSfeWoOpSteps(String text, SfeWoOpStepNotificationDTO sfeNotificationDTO, boolean forSubject) {

        if (!StringUtils.isBlank(sfeNotificationDTO.getWorkOrder())) {
            text = text.replace(generateKeyForFields(forSubject, "Work Order"), sanitizeString(sfeNotificationDTO.getWorkOrder()));
        }
        if (!StringUtils.isBlank(sfeNotificationDTO.getOperationCode())) {
            text = text.replace(generateKeyForFields(forSubject, "Operation Code"), sanitizeString(sfeNotificationDTO.getOperationCode()));
        }
        if (sfeNotificationDTO.getStepOrder() != 0) {
            text = text.replace(generateKeyForFields(forSubject, "Step Order"), String.valueOf(sfeNotificationDTO.getStepOrder()));
        }
        if (sfeNotificationDTO.getStepOrderSub() != 0) {
            text = text.replace(generateKeyForFields(forSubject, "Sub Step Order"), String.valueOf(sfeNotificationDTO.getStepOrderSub()));
        }
        if (!StringUtils.isBlank(sfeNotificationDTO.getWorkCenter())) {
            text = text.replace(generateKeyForFields(forSubject, "Work Center"), sanitizeString(sfeNotificationDTO.getWorkCenter()));
        }
        if (!StringUtils.isBlank(sfeNotificationDTO.getOperationStatus())) {
            text = text.replace(generateKeyForFields(forSubject, "Operation Status"), sanitizeString(sfeNotificationDTO.getOperationStatus()));
        }
        if (!StringUtils.isBlank(sfeNotificationDTO.getPartNumber())) {
            text = text.replace(generateKeyForFields(forSubject, "Part Number"), sanitizeString(sfeNotificationDTO.getPartNumber()));
        }
        if (!StringUtils.isBlank(sfeNotificationDTO.getApprovalGroup())) {
            text = text.replace(generateKeyForFields(forSubject, "Approval Group"), sanitizeString(sfeNotificationDTO.getApprovalGroup()));
        }
        if (sfeNotificationDTO.getActionItemNumber() > 0) {
            text = text.replace(generateKeyForFields(forSubject, "Action Item Number"), String.valueOf(sfeNotificationDTO.getActionItemNumber()));
        }
        if (!isNullorEmpty(sfeNotificationDTO.getSummaryText())) {
            text = text.replace(generateKeyForFields(forSubject, "Action Item Summary"), sanitizeString(sfeNotificationDTO.getSummaryText()));
        }
        if (!isNullorEmpty(sfeNotificationDTO.getActionItemText())) {
            text = text.replace(generateKeyForFields(forSubject, "Action Item Text"), sanitizeString(sfeNotificationDTO.getActionItemText()));
        }
        if (!isNullorEmpty(sfeNotificationDTO.getActionItemNumberListString())) {
            text = text.replace(generateKeyForFields(forSubject, "Action Item #"), String.valueOf(sfeNotificationDTO.getActionItemNumberListString()));
        }

        return text;
    }

    public Pair<Boolean,Set<String>> sendEmailRecordForSfeWoOperationSteps(GNotificationTemplate notificationTemplate,
                                                                            String businessUnit,
                                                                            String toId,
                                                                            MODULE_NAME moduleName,
                                                                            String recordType,
                                                                            String recordNumber,
                                                                            TEmailOptions emailOptions,
                                                                            boolean escalation) throws  Exception {
        Pair<Boolean,Set<String>> res = new Pair<>(false, new HashSet<>());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            res = sendEmailRecordForSfeWoOperationSteps( notificationTemplate, businessUnit, toId, moduleName,
                    recordType, recordNumber, emailOptions, escalation, session);

            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            e.printStackTrace();
            throw e;
        } finally {
            session.close();
        }
        return res;
    }

    public Pair<Boolean,Set<String>> sendEmailRecordForSfeWoOperationSteps(GNotificationTemplate notificationTemplate,
                                                                           String businessUnit,
                                                                           String toId,
                                                                           MODULE_NAME moduleName,
                                                                           String recordType,
                                                                           String recordNumber,
                                                                           TEmailOptions emailOptions,
                                                                           boolean escalation,
                                                                           Session session) throws  Exception {
        return sendEmailRecordForSfeWoOperationSteps(session, notificationTemplate, businessUnit, toId, moduleName,
                recordType, recordNumber, emailOptions, escalation);

    }

    public Pair<Boolean,Set<String>> sendEmailRecordForSfeWoOperationSteps(Session session,
                                                                            GNotificationTemplate notificationTemplate,
                                                                            String businessUnit,
                                                                            String toId,
                                                                            MODULE_NAME moduleName,
                                                                            String recordType,
                                                                            String recordNumber,
                                                                            TEmailOptions emailOptions,
                                                                            boolean escalation) throws Exception {
        boolean result;
        Pair<Boolean,Set<String>> response = new Pair<>(true, new HashSet<>());

        Map<String, String> emailByLogin = new HashMap<>();
        Map<String, String> nameByLogin = new HashMap<>();
        Set<String> primaryLogins = new HashSet<>();
        Set<String> ccLogins = new HashSet<>();
        String rType = processRecipientIdForEmail(session, toId, businessUnit,
                emailByLogin, nameByLogin,
                primaryLogins, ccLogins,
                moduleName, false, false);
        
        result = sendCommonRecordEmail(session, notificationTemplate, notificationTemplate.getDescription(), primaryLogins,
                ccLogins, emailByLogin, recordType, toId, rType, recordNumber, emailOptions, escalation);

        response = new Pair<>(result, primaryLogins);
        session.flush();

        return response;
    }

    @Transactional
    public void sendActionItemReassignmentEmail(ActionItem actionItem) throws Exception {
        GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(userInfo.getBusinessUnit());
        String templateDescription = businessUnitObj.getgBusinessUnitExt().getSfeActionItemEmailTemplate();
        if (isNullorEmpty(templateDescription)) {
            templateDescription = "SFE Action Item Notification";
        }
        String recordType = "Work Order + Operation Code";
        String recordNumber = actionItem.getWorkOrder() + " + " + actionItem.getOperationCode()
                            + " + " + actionItem.getStepOrder() + "/" + actionItem.getStepOrderSub();

        SfeWoOpStepNotificationDTO sfeNotificationDTO = new SfeWoOpStepNotificationDTO();
        PropertyHelper.copyProperties(actionItem, sfeNotificationDTO);

        // Get part number from work order since ActionItem domain doesn't have it
        Session session = sessionFactory.getCurrentSession();
        if (!isNullorEmpty(actionItem.getWorkOrder())) {
            try {
                String hql = "SELECT wo.partNumber FROM GWorkOrders wo " +
                            "WHERE wo.workOrder = :workOrder " +
                            "AND wo.businessUnit = :businessUnit";
                String partNumber = (String) session.createQuery(hql)
                    .setParameter("workOrder", actionItem.getWorkOrder())
                    .setParameter("businessUnit", actionItem.getBusinessUnit())
                    .uniqueResult();

                if (partNumber != null) {
                    sfeNotificationDTO.setPartNumber(partNumber);
                }
            } catch (Exception e) {
                logger.error("Error fetching part number for work order: " +
                    actionItem.getWorkOrder(), e);
            }
        }

        writeEmailRecordForSfeWoOperationSteps(
                sfeNotificationDTO,
                actionItem.getAssignedTo(),
                templateDescription,
                businessUnitObj.getBusinessUnit(),
                EnumTypes.MODULE_NAME.SFE.toString(),
                recordType, recordNumber, false, session
        );
    }

    private boolean isInActiveApprovalGroups(String toId, List<String> buList){
        if(TipUtils.isApprovalGroup(toId)) {
            GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(buList, toId); // this method searches approval groups of Rstatus A
            // if the approval group we are searching for is inactive, the query will return null
            return gApprGroups == null;
        }
        return false;
    }

    private void processInactiveLoginsForShowingLog(String moduleName, Set<String> logins, Boolean isForPrimaryLogins, Boolean escalation, String businessUnit, String recipient,
                                                    String rtype, GNotificationTemplate template, Map<String, String> emailByLogin) {
        Set<AcIds> inactiveAcIds = new HashSet<>();
        removeInactiveLogins(logins, inactiveAcIds);
        showErrorLogForInactiveLogins(moduleName, inactiveAcIds, isForPrimaryLogins, escalation, businessUnit, recipient, rtype, template, emailByLogin);
    }

    private void removeInactiveLogins(Set<String> logins, Set<AcIds> inactiveAcIds) {
        Set<String> inactiveLogins = new HashSet<>();
        for (String login : logins) {
            AcIds acIds = businessUnitDAO.getAcIds(login);
            if (acIds != null && isLoginIdInactive(acIds)) {
                inactiveAcIds.add(acIds);
                inactiveLogins.add(login);
            }
        }
        logins.removeAll(inactiveLogins);
    }

    private boolean isLoginIdInactive(AcIds acIds) {
        return "I".equals(acIds.getRStatus());
    }

    private void showErrorLogForInactiveLogins(String moduleName, Set<AcIds> inactiveAcIds, boolean isForPrimaryLogins, boolean escalation, String businessUnit,
                                               String recipient, String rtype, GNotificationTemplate template, Map<String, String> emailByLogin) {
        for (AcIds acIds : inactiveAcIds) {
            if(acIds != null) {
                String messageText = isForPrimaryLogins ? getErrorMessageTextForInactivePrimaryLogins(acIds) : getErrorMessageForInactiveCcLogins(acIds);
                String email = emailByLogin.get(acIds.getLoginid());
                String primaryLogin = isForPrimaryLogins ? acIds.getLoginid() : "";
                String ccLogin = !isForPrimaryLogins ? acIds.getLoginid() : "";
                String email1 = isForPrimaryLogins && !isNullorEmpty(email) ? email : "";
                String cc1 = !isForPrimaryLogins && !isNullorEmpty(email) ? email : "";
                generateEventViewerRecordForInactiveUsers(moduleName, messageText, escalation, "E", businessUnit, recipient, rtype, template, primaryLogin, ccLogin, email1, cc1);
            }
        }
    }

    private void showErrorLogForInactiveApprovalGroups(String moduleName, String approvalGroup, boolean escalation, String businessUnit, String recipient, String rtype) {
        String messageText = getErrorMessageForInactiveApprovalGroup(approvalGroup);
        generateEventViewerRecordForInactiveUsers(moduleName, messageText, escalation, "E", businessUnit, recipient, rtype, null, "", "", "", "");
    }

    private String getErrorMessageTextForInactivePrimaryLogins(AcIds acIds) {
        String loginId = acIds.getLoginid() + " ";
        String firstName = isNullorEmpty(acIds.getFirstname()) ? "" : acIds.getFirstname() + " ";
        String lastName = isNullorEmpty(acIds.getLastname()) ? "" : acIds.getLastname() + " ";
        return "Primary Email Recipient " + loginId + firstName + lastName + "is an inactive Login ID. Email not sent.";
    }

    private String getErrorMessageForInactiveCcLogins(AcIds acIds) {
        String loginId = acIds.getLoginid() + " ";
        String firstName = isNullorEmpty(acIds.getFirstname()) ? "" : acIds.getFirstname() + " ";
        String lastName = isNullorEmpty(acIds.getLastname()) ? "" : acIds.getLastname() + " ";
        return "CC... Email Recipient " + loginId + firstName + lastName + "is an inactive Login ID and not included in the Email.";
    }

    private String getErrorMessageForInactiveApprovalGroup(String approvalGroup) {
        return "Primary Email Recipient "+ approvalGroup + " is an inactive Approval Group. Email not sent.";
    }

    private void processInactivePersonnelForShowingLog(String moduleName, Set<String> personnel, Boolean isForPrimaryLogins, Boolean escalation, String businessUnit, String recipient,
                                                       String rtype, GNotificationTemplate template, Map<String, String> emailByLogin) {
        Set<TmPersonnel> inactiveTmPersonnel = new HashSet<>();
        removeInactivePersonnel(personnel, inactiveTmPersonnel);
        showErrorLogForInactivePersonnel(moduleName, inactiveTmPersonnel, isForPrimaryLogins, escalation, businessUnit, recipient, rtype, template, emailByLogin);
    }

    private void removeInactivePersonnel(Set<String> personnelIds, Set<TmPersonnel> inactiveTmPersonnel) {
        Set<String> inactivePersonnelIds = new HashSet<>();
        for (String personnelId : personnelIds) {
            List<TmPersonnel> tmPersonnel = trainingManagementDAO.getTmPersonnelByPersonnelId(personnelId);
            if (tmPersonnel != null && "I".equals(tmPersonnel.get(0).getRStatus())) {
                inactiveTmPersonnel.add(tmPersonnel.get(0));
                inactivePersonnelIds.add(personnelId);
            }
        }
        personnelIds.removeAll(inactivePersonnelIds);
    }

    private void showErrorLogForInactivePersonnel(String moduleName, Set<TmPersonnel> inactiveTmPersonnel, boolean isForPrimaryLogins, boolean escalation, String businessUnit,
                                                  String recipient, String rtype, GNotificationTemplate template, Map<String, String> emailByLogin) {
        for (TmPersonnel tmPersonnel: inactiveTmPersonnel) {
            if(tmPersonnel != null) {
                String messageText = getErrorMessageTextForInactivePersonnel(tmPersonnel, isForPrimaryLogins);
                String email = emailByLogin.get(tmPersonnel.getPersonnelId());
                String primaryLogin = isForPrimaryLogins ? tmPersonnel.getPersonnelId() : "";
                String ccLogin = !isForPrimaryLogins ? tmPersonnel.getPersonnelId() : "";
                String email1 = isForPrimaryLogins && !isNullorEmpty(email) ? email : "";
                String cc1 = !isForPrimaryLogins && !isNullorEmpty(email) ? email : "";
                generateEventViewerRecordForInactiveUsers(moduleName, messageText, escalation, "E", businessUnit, recipient, rtype, template, primaryLogin, ccLogin, email1, cc1);
            }
        }
    }

    private String getErrorMessageTextForInactivePersonnel(TmPersonnel tmPersonnel, boolean isForPrimaryLogins) {
        String personnelId = tmPersonnel.getPersonnelId() + " ";
        String firstName = isNullorEmpty(tmPersonnel.getFirstname()) ? "" : tmPersonnel.getFirstname() + " ";
        String lastName = isNullorEmpty(tmPersonnel.getLastname()) ? "" : tmPersonnel.getLastname() + " ";
        if(isForPrimaryLogins){
            return "Primary Email Recipient " + personnelId + firstName + lastName + "is an inactive Personnel. Email not sent.";
        } // else
        return "CC... Email Recipient " + personnelId + firstName + lastName + "is an inactive Personnel and not included in the Email.";
    }

    private void generateEventViewerRecordForInactiveUsers(String moduleName, String messageText, boolean escalation, String recordStatus, String businessUnit,
                                                           String recipient, String rtype, GNotificationTemplate template, String primaryLogins, String ccLogins,
                                                           String email1, String cc1) {
        Date today = dateUtils.getCurrentUTCDate();
        GEmailMsgWeb emailMsg = new GEmailMsgWeb();
        String messageType = escalation ? "ESC" + moduleName : moduleName;
        emailMsg.setMessageType(messageType);
        emailMsg.setMessageText(messageText);
        emailMsg.setrStatus(recordStatus);
        emailMsg.setEnteredDate(today);
        emailMsg.setBusinessUnit(businessUnit);
        emailMsg.setRecipientCode(recipient);
        emailMsg.setRecipientType(rtype);
        emailMsg.setMessageMtsn(0);
        emailMsg.setPrimaryLogins(primaryLogins);
        emailMsg.setRecipntEmailAddr(email1);
        emailMsg.setCcLogins(ccLogins);
        emailMsg.setCcEmailAddr(cc1);
        if(template != null) {
            emailMsg.setContent(template.getContentText());
            emailMsg.setSubject(template.getSubject());
            emailMsg.setFromEmail(template.getFromEmail());
        }
        emailMsgWebDAO.insertEmailMsgWebRecord(emailMsg);
    }

    private String removeFirstNewLine(String text) {
        if (!isNullorEmpty(text) && text.contains("<p>") && "<p>".equals(text.substring(0,3))) {
            text = text.replaceFirst("</p>","");
            text = text.replaceFirst("<p>","");
        }
        if (!isNullorEmpty(text) && text.contains("<br>") && "<br>".equals(text.substring(0,4))) {
            text = text.replaceFirst("<br>","");
        }
        // We are replacing all <p> tags as <br> tags later. <p><br> will become 2 <br> tags consecutively. That's why first <p> tag before <br> should be removed
        if (!isNullorEmpty(text) && text.contains("<p><br>")) {
            text = text.replaceAll("<p><br>","<br>");
        }
        return text;
    }

    private String replaceAllPTags(String text) {
        if (!isNullorEmpty(text)) {
            text = text.replaceAll("</p>","");
            text = text.replaceAll("<p>","<br>");
        }
        return text;
    }

    public void populateTemplateFieldsForMfgPlan(GNotificationTemplate template, ManufacturingPlanDTO manufacturingPlanDTO,
                                             TEmailOptions emailOptions, String formattedWhoResp, String respApprGrp) {
        if (template != null) {
            template.setContentText(populateFieldsForMfgPlan(template.getContentText(), manufacturingPlanDTO, false,
                    formattedWhoResp, respApprGrp));
            template.setSubject(populateFieldsForMfgPlan(template.getSubject(), manufacturingPlanDTO, true,
                    formattedWhoResp, respApprGrp));
            // to handle default notifications
            if ("SMTP_USERNAME".equals(template.getFromEmail())) {
                template.setFromEmail(emailOptions.smtpUserName);
            }
        }
    }

    public void populateTemplateFieldsForWorkOrder(GNotificationTemplate template, GWorkOrders workOrder, ManufacturingPlanDTO manufacturingPlanDTO,
                                                 TEmailOptions emailOptions, String formattedWhoResp, String respApprGrp) {
        if (template != null) {
            template.setContentText(populateFieldsForWorkOrder(template.getContentText(), workOrder, manufacturingPlanDTO, false,
                    formattedWhoResp, respApprGrp));
            template.setSubject(populateFieldsForWorkOrder(template.getSubject(), workOrder, manufacturingPlanDTO, true,
                    formattedWhoResp, respApprGrp));
            // to handle default notifications
            if ("SMTP_USERNAME".equals(template.getFromEmail())) {
                template.setFromEmail(emailOptions.smtpUserName);
            }
        }
    }

    private String populateFieldsForMfgPlan(String text, ManufacturingPlanDTO manufacturingPlanDTO, boolean forSubject,
                                            String whoRespFormatted, String respApprGrp) {
        text = text.replace(generateKeyForFields(forSubject, "Plan Number"), "" + manufacturingPlanDTO.getPlanNumber());
        text = text.replace(generateKeyForFields(forSubject, "Plan Revision"), "" + manufacturingPlanDTO.getPlanRevision());
        text = text.replace(generateKeyForFields(forSubject, "Part Number"), sanitizeString(manufacturingPlanDTO.getPartNumber()));
        text = text.replace(generateKeyForFields(forSubject, "Part Description"), sanitizeString(manufacturingPlanDTO.getPartDesc()));
        text = text.replace(generateKeyForFields(forSubject, "Part Revision"), sanitizeString(manufacturingPlanDTO.getPartRevision()));
        text = text.replace(generateKeyForFields(forSubject, "Business Unit"), sanitizeString(manufacturingPlanDTO.getBusinessUnit()));
        text = text.replace(generateKeyForFields(forSubject, "Routing Number"), "" + manufacturingPlanDTO.getRouteNumber());
        // TFS-2506384: Changed key from "MRP Revision" to "Routing Revision"
        text = text.replace(generateKeyForFields(forSubject, "Routing Revision"), sanitizeString(manufacturingPlanDTO.getRoutingRevision()));
        text = text.replace(generateKeyForFields(forSubject, "Alternate"), sanitizeString(manufacturingPlanDTO.getAlternate()));
        String changeComments = memoService.getMemoText(new MemoRequestDTO("G", "A", manufacturingPlanDTO.getChangeCommentsMtsn() ),manufacturingPlanDTO.getBusinessUnit()).getText();
        text = text.replace(generateKeyForFields(forSubject, "Change Comments"), sanitizeString(changeComments));
        text = text.replace(generateKeyForFields(forSubject, "Planning Approval Type"), sanitizeString(manufacturingPlanDTO.getPlanningApprovalType()));
        text = text.replace(generateKeyForFields(forSubject, "Planning Type"), sanitizeString(manufacturingPlanDTO.getPlanningType()));
        text = text.replace(generateKeyForFields(forSubject, "Planner"), sanitizeString(manufacturingPlanDTO.getPartPlanner()));
        text = text.replace(generateKeyForFields(forSubject, "Part Group"), sanitizeString(manufacturingPlanDTO.getPartGroup()));
        text = text.replace(generateKeyForFields(forSubject, "Product Group"), sanitizeString(manufacturingPlanDTO.getProdGroup()));
        text = text.replace(generateKeyForFields(forSubject, "Commodity Code"), sanitizeString(manufacturingPlanDTO.getCommRefNum()));
        text = text.replace(generateKeyForFields(forSubject, "End Use / Part Model"), sanitizeString(manufacturingPlanDTO.getModelNumber()));
        if (!forSubject) {
            String respForApproval = respApprGrp + " (" + whoRespFormatted + ") ";
            text = text.replace(generateKeyForFields("Responsible for Approval"),
                    StringUtils.isNotEmpty(whoRespFormatted) ? respForApproval : getLoginIdDetailsString(
                            manufacturingPlanDTO.getWhoModified()));
        }
        return text;
    }

    private String populateFieldsForWorkOrder(String text, GWorkOrders workOrder, ManufacturingPlanDTO manufacturingPlanDTO, boolean forSubject,
                                            String whoRespFormatted, String respApprGrp) {
        text = text.replace(generateKeyForFields(forSubject, "Work Order"), workOrder.getWorkOrder());
        text = text.replace(generateKeyForFields(forSubject, "Work Order Qty"), "" + workOrder.getOrderQty());
        text = text.replace(generateKeyForFields(forSubject, "Change Event Number"), "" + workOrder.getChangeEventNum());
        text = text.replace(generateKeyForFields(forSubject, "Plan Number"), "" + workOrder.getPlanNumber());
        text = text.replace(generateKeyForFields(forSubject, "Plan Revision"), "" + workOrder.getPlanRevision());
        text = text.replace(generateKeyForFields(forSubject, "Part Number"), sanitizeString(manufacturingPlanDTO.getPartNumber()));
        text = text.replace(generateKeyForFields(forSubject, "Part Description"), sanitizeString(manufacturingPlanDTO.getPartDesc()));
        text = text.replace(generateKeyForFields(forSubject, "Part Revision"), sanitizeString(manufacturingPlanDTO.getPartRevision()));
        text = text.replace(generateKeyForFields(forSubject, "Business Unit"), sanitizeString(workOrder.getBusinessUnit()));
        text = text.replace(generateKeyForFields(forSubject, "Routing Number"), "" + workOrder.getRouteNumber());
        // TFS-2506384: Changed key from "MRP Revision" to "Routing Revision"
        text = text.replace(generateKeyForFields(forSubject, "Routing Revision"), sanitizeString(workOrder.getRoutingRevision()));
        text = text.replace(generateKeyForFields(forSubject, "Alternate"), sanitizeString(workOrder.getAlternate()));
        String changeComments = memoService.getMemoText(new MemoRequestDTO("G", "A", manufacturingPlanDTO.getChangeCommentsMtsn() ), manufacturingPlanDTO.getBusinessUnit()).getText();
        text = text.replace(generateKeyForFields(forSubject, "Change Comments"), sanitizeString(changeComments));
        text = text.replace(generateKeyForFields(forSubject, "Planning Approval Type"), sanitizeString(workOrder.getPlanningApprovalType()));
        text = text.replace(generateKeyForFields(forSubject, "Planning Type"), sanitizeString(manufacturingPlanDTO.getPlanningType()));
        text = text.replace(generateKeyForFields(forSubject, "Planner"), sanitizeString(manufacturingPlanDTO.getPartPlanner()));
        text = text.replace(generateKeyForFields(forSubject, "Part Group"), sanitizeString(manufacturingPlanDTO.getPartGroup()));
        text = text.replace(generateKeyForFields(forSubject, "Product Group"), sanitizeString(manufacturingPlanDTO.getProdGroup()));
        text = text.replace(generateKeyForFields(forSubject, "Commodity Code"), sanitizeString(manufacturingPlanDTO.getCommRefNum()));
        text = text.replace(generateKeyForFields(forSubject, "End Use / Part Model"), sanitizeString(manufacturingPlanDTO.getModelNumber()));
        if (!forSubject) {
            String respForApproval = respApprGrp + " (" + whoRespFormatted + ") ";
            text = text.replace(generateKeyForFields("Responsible for Approval"),
                    StringUtils.isNotEmpty(whoRespFormatted) ? respForApproval : getLoginIdDetailsString(
                            manufacturingPlanDTO.getWhoModified()));
        }
        return text;
    }

    public String replaceNonBreakingSpaces(String contentText) {
        contentText = contentText.replaceAll("\u00A0", " ");
        return contentText;
    }

    public String populateRecordLink(String text, String recordLink) {
        return text.replace(generateKeyForFields("Record Link"), "<a  href= \"" + recordLink + "\">" + recordLink + "</a>");
    }
}

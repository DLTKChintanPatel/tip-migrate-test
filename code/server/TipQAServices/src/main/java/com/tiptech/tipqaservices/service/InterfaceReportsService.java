// LINT_TAG 40EC8AF13D33B53E281B9A9CBC19D719DD4C11A6A43B1AED944432816CEB4961
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.EmailMsgWebDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceReportsDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceReportsMailDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.RiWarningReportDTO;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SendEmailInfoDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;


@Service(value = "InterfaceReportsService")
@Scope("singleton")
public class InterfaceReportsService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceCronsService.class);

    @Autowired
    private InterfaceReportsDAO interfaceReportsDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ServletContext context;

    @Autowired
    private InterfaceDAO interfaceDao;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private EmailMsgWebDAO emailMsgWebDAO;

    @Autowired
    private ThreadExecutorService executorService;

    @Autowired
    NotificationService notificationService;

    @Autowired
    NotificationTemplateService notificationTemplateService;


    @Override
    Boolean processAgentRiWarning(AgentInfoDTO agentInfo, long logId) throws Exception {

        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        String agentName = "RiWarning";

        try {
            interfaceReportsDAO.addInitializationLog(agentName, logId, agentInfo);

            response = processAgentRiWarning(agentInfo, logId, logs, agentName);

        } catch (Exception e) {
            interfaceReportsDAO.pushExceptionLog(agentInfo, logs, logId, agentName, e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed RI Warning");
        }

        return response;
    }

    public Boolean processAgentRiWarning(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {

        boolean response = false;

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        List<Object[]> poDetailList = interfaceReportsDAO.getPoForRiWarning(businessUnit);

        List<RiWarningReportDTO> riWarningReportList = new ArrayList<RiWarningReportDTO>();
        for (Object[] item : poDetailList) {
//            RiPoLineItem poLine = new RiPoLineItem();
//
//            poLine.setBusinessUnit((String) item[0]);
//            poLine.setPartNumber((String) item[1]);
//            poLine.setPartRevision((String) item[2]);
//            poLine.setSupplier((String) item[3]);
//            poLine.setSiteCode((String) item[4]);
//            poLine.setPoNumber((String) item[5]);
//            poLine.setPoLine(((Number) item[6]).longValue());

//            if (hasSpecificCriteriaForRiWarning(poLine, businessUnit) == true
//             || hasCommonCriteriaByClauseForRiWarning((String) item[5], businessUnit) == true
//             || hasCommonCriteriaByPartGroupForRiWarning((String) item[8], businessUnit) == true
//             || hasCommonCriteriaByCommodityCodeForRiWarning((String) item[7], businessUnit) == true) {
//                continue;
//            }

            RiWarningReportDTO riWarningReport = new RiWarningReportDTO();
            riWarningReport.setPartNumber((String) item[0]);
            riWarningReport.setPartGroup((String) item[1]);
            riWarningReport.setPartDesc((String) item[2]);
            riWarningReport.setModelNumber((String) item[3]);
            riWarningReport.setDateModified((Date) item[4]);
            riWarningReport.setCommRefNum((String) item[5]);
            riWarningReport.setBusinessUnit((String) item[6]);
            riWarningReport.setPartRevision((String) item[7]);

//            riWarningReport.setBusinessUnit((String) item[0]);
//            riWarningReport.setPartNumber((String) item[1]);
//            riWarningReport.setPartRevision((String) item[2]);
//            riWarningReport.setCommRefNum((String) item[7]);
//            riWarningReport.setPartGroup((String) item[8]);
//            riWarningReport.setPartDesc((String) item[9]);
//            riWarningReport.setModelNumber((String) item[10]);
//            riWarningReport.setDateModified((Date) item[11]);

            riWarningReportList.add(riWarningReport);
        }

        List<Object[]> partDetailList = interfaceReportsDAO.getPartDetailsForRiWarning(businessUnit);
        List<RiWarningReportDTO> riPartWarningReportList = new ArrayList<RiWarningReportDTO>();
        for(Object[] item : partDetailList) {
            RiWarningReportDTO partWarning = new RiWarningReportDTO();
            partWarning.setPartNumber((String) item[0]);
            partWarning.setPartGroup((String) item[1]);
            partWarning.setPartDesc((String) item[2]);
            partWarning.setModelNumber((String) item[3]);
            partWarning.setDateModified((Date) item[4]);
            partWarning.setCommRefNum((String) item[5]);
            partWarning.setBusinessUnit((String) item[6]);
            partWarning.setPartRevision((String) item[7]);
            riPartWarningReportList.add(partWarning);
        }

        try {
            /* User home directory location */
            //String userHomeDirectory = System.getProperty("user.home");
            /* Output file location */
            //String outputFile = userHomeDirectory + File.separatorChar + "JasperTableExample2.pdf";

            /* Convert List to JRBeanCollectionDataSource */
            JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(riWarningReportList);
            JRBeanCollectionDataSource partJRBean = new JRBeanCollectionDataSource(riPartWarningReportList);

            //dont send email if no records to send.
            if(riWarningReportList.size() <= 0 && riPartWarningReportList.size() <= 0) {
                return response;
            }

            /* Map to hold Jasper report Parameters */
            Map<String, Object> parameters = new HashMap<String, Object>();
            parameters.put("ItemDataSource", itemsJRBean);
            parameters.put("PartDataSource", partJRBean);
            parameters.put("BusinessUnit", businessUnit.getBusinessUnit());
            if(riWarningReportList.size() > 0) {
                parameters.put("Header1", "Parts Currently on PO");
            }
            if(riPartWarningReportList.size() > 0) {
                String curDate = dateUtils.getCurrentUTCDate().toString();
                parameters.put("Header2", "Parts with no PO as of: " + curDate);
            }

            /* Using compiled version(.jasper) of Jasper report to generate PDF */
            String webAppContextPath = context.getRealPath("");
            String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "riWarningReport" + File.separator + "riWarningReport.jasper";
            JRFileVirtualizer virtualizer = reportService.createVirtualizer();
            try {
                parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
                JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

                /* outputStream to create PDF */
                //OutputStream outputStream = new FileOutputStream(new File(outputFile));
                /* Write content to PDF file */
//            JasperExportManager.exportReportToPdfStream(jasperPrint, outputStream);
//            outputStream.close();

                AgentInfoDTO agentDetail = (interfaceDao.getAgentDetail(businessUnit.getBusinessUnit(), "RIWARNING", "REPORTS", "REPORTS")).get(0);
                List<String> loginids = Arrays.asList(agentDetail.getAgentOptions().tRIWarningOptions.emailRecipient.split("\\s*;\\s*"));
                List<FindFormLoginIdDTO> loginIdList = userDAO.getLoginIdDetailList(loginids);

                List<String> emailRecipients = new ArrayList<>();
                String recString = "";
                for (FindFormLoginIdDTO loginId : loginIdList) {
                    String email = loginId.getEmail();
                    if (email != null && interfaceReportsDAO.isValidEmail(email)) {
                        emailRecipients.add(email);
                        recString = recString + email + ";";
                    }
                }

                TEmailOptions emailOptions = interfaceReportsDAO.getEmailOptions(agentDetail.getBusinessUnit());

                String emailToAddress = getEmailToStringFromListOfRecipients(emailRecipients);
                String emailFromAddress = !isNullorEmpty(emailOptions.smtpUserName) ? emailOptions.smtpUserName : InterfaceReportsMailDAO.getDefaultFrom();
                SendEmailInfoDTO emailInfoDTO = new SendEmailInfoDTO(
                        emailOptions, dateUtils.getCurrentUTCDate(), InterfaceReportsMailDAO.exportReportToByteArray(jasperPrint), true,
                        "RI Warning Report.pdf", emailToAddress, emailFromAddress, null, "Supplier Parts Without Planning",
                        agentDetail.getAgentOptions().tRIWarningOptions.pageContent, false,""
                );
                EmailSendingService emailSendingService = new EmailSendingService(emailInfoDTO, notificationService, notificationTemplateService, emailMsgWebDAO);
                ExecutorService executor = executorService.getInstance();
                Future<Boolean> emailSendingFuture = executor.submit(emailSendingService);
                response = emailSendingFuture.get().booleanValue();
                if(response) {
                    //create email record to show in event viewer.
                    GEmailMsgWeb emailMsg = interfaceReportsDAO.createEmailMsgWeb("RI", agentInfo.getBusinessUnit(), "",
                            "", "", "", recString, "", "", "", dateUtils.getCurrentUTCDate(), agentDetail.getAgentOptions().tRIWarningOptions.pageContent, "Supplier Parts Without Planning");
                    Session hibSession = sessionFactory.getCurrentSession();
                    emailMsgWebDAO.insertEmailMsgWebRecord(hibSession, emailMsg);
                }
            } finally {
                virtualizer.cleanup();
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }

        return response;
    }

    public String getEmailToStringFromListOfRecipients(List<String> recipients) {
        String toList = String.join(";", recipients);
        return toList;
    }
}

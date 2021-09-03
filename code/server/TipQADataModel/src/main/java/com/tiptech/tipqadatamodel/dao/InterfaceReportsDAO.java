// LINT_TAG 48E36D0D05A95358E59EE283539CB597884C2DCE04A47151460827173CF582D5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GEmailMsgWeb;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiWarningReportDTO;
import com.tiptech.tipqadatamodel.domain.TEmailOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.io.File;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;

import java.util.*;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
//import org.hibernate.Session;


@Repository(value = "InterfaceReportsDAO")
@Transactional
public class InterfaceReportsDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceCronsDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;


    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private InterfaceDAO interfaceDao;
    
    @Autowired
    private UserDAO userDAO;

    @Autowired
    private EmailMsgWebDAO emailMsgWebDAO;

    public void addInitializationLog(String agentName, long logId, AgentInfoDTO agentInfo) throws Exception {
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started " + agentName);
    }

    public void pushExceptionLog(AgentInfoDTO agentInfo, List<AgentLogDTO> logs, long logId, String agentName, Exception e) {
        String stackTrace =  AgentUtil.getStackTraceMessage(e);
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceReportsDAO.processAgent" + agentName + " Exception: " + e.getMessage(), logs, stackTrace);
    }

    public Boolean processAgentRiWarning(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {
        
        boolean response = false;

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        
        List<Object[]> poDetailList = getPoForRiWarning(businessUnit);
        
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

        List<Object[]> partDetailList = getPartDetailsForRiWarning(businessUnit);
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
                if (email != null && isValidEmail(email)) {
                    emailRecipients.add(email);
                    recString = recString + email + ";";
                }
            }

            TEmailOptions emailOptions = getEmailOptions(agentDetail.getBusinessUnit());
            
            response = InterfaceReportsMailDAO.sendMail(jasperPrint, emailRecipients, dateUtils.getCurrentUTCDate(), emailOptions, agentDetail.getAgentOptions().tRIWarningOptions.pageContent, agentInfo.getBusinessUnit());
            if(response) {
                //create email record to show in event viewer.
                GEmailMsgWeb emailMsg = createEmailMsgWeb("RI", agentInfo.getBusinessUnit(), "",
                        "", "", "", recString, "", "", "", dateUtils.getCurrentUTCDate(), agentDetail.getAgentOptions().tRIWarningOptions.pageContent, "Supplier Parts Without Planning");
                Session hibSession = sessionFactory.getCurrentSession();
                emailMsgWebDAO.insertEmailMsgWebRecord(hibSession, emailMsg);
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }

        return response;
    }

    public GEmailMsgWeb createEmailMsgWeb(String messageType, String businessUnit, String recipient, String rtype,
                                          String primaryLogins, String ccLogins, String email1, String email2,
                                          String cc1, String cc2, Date today, String contentText, String subject) {
        GEmailMsgWeb emailMsg = new GEmailMsgWeb();
        emailMsg.setRecipientCode(recipient);
        emailMsg.setRecipientType(rtype);
        emailMsg.setRecipntEmailAddr(email1);
        emailMsg.setRecipntEmailAddr2(email2);
        emailMsg.setMessageType(messageType);
        emailMsg.setMessageText("");
        emailMsg.setComments("");
        emailMsg.setEnteredDate(today);
        emailMsg.setSentDate(today);
        emailMsg.setSentDate(today);
        emailMsg.setrStatus("A");
        emailMsg.setBusinessUnit(businessUnit);
        emailMsg.setMessageText2(null);
        emailMsg.setReportType(null);
        emailMsg.setPrimaryLogins(primaryLogins);
        emailMsg.setCcLogins(ccLogins);
        emailMsg.setCcEmailAddr(cc1);
        emailMsg.setCcEmailAddr2(cc2);
        emailMsg.setMessageMtsn(0);
        emailMsg.setDocumentSn(null);
        emailMsg.setSiteCode(null);
        emailMsg.setrStatus("D");
        if(!isNullorEmpty(contentText)){
            emailMsg.setContent(contentText);
            //emailMsg.setMessageText(contentText);
        }
        emailMsg.setSubject(subject);
        return emailMsg;
    }
    
    private boolean isValidEmail(String email) {
        String regex = "^[\\w-_\\.+]*[\\w-_\\.]\\@([\\w]+\\.)+[\\w]+[\\w]$";
        return email.matches(regex);
    }
    
    private boolean hasSpecificCriteriaForRiWarning(RiPoLineItem poItem, GBusinessUnit businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT 1 from ri_criteria c ");
        sql.append(" where 1 = 1 ");
        sql.append(" and c.business_unit in (:BU, :MB) ");
        if (poItem.getPartNumber() != null) {
            sql.append(" and (c.part_number = :po_part_number ");
        }
        if (poItem.getPartRevision() != null) {
            sql.append(" or c.part_revision = :po_part_revision ");
        }
        if (poItem.getSupplier() != null) {
            sql.append(" or c.supplier = :po_supplier ");
        }
        if (poItem.getSiteCode() != null) {
            sql.append(" or c.site_code = :po_site_code ");
        }
        if (poItem.getPoNumber() != null) {
            sql.append(" or c.po_number = :po_po_number ");
        }
        sql.append(" or c.po_line = :po_po_line) ");
        sql.append(" and c.r_status = 'A' ");
        sql.append(" and c.date_approved is not null;");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MB", businessUnit.getParentBu());
        
        if (poItem.getPartNumber() != null) {
            query.setParameter("po_part_number", poItem.getPartNumber());
        }
        if (poItem.getPartRevision() != null) {
            query.setParameter("po_part_revision", poItem.getPartRevision());
        }
        if (poItem.getSupplier() != null) {
            query.setParameter("po_supplier", poItem.getSupplier());
        }
        if (poItem.getSiteCode() != null) {
            query.setParameter("po_site_code", poItem.getSiteCode());
        }
        if (poItem.getPoNumber() != null) {
            query.setParameter("po_po_number", poItem.getPoNumber());
        }
        
        query.setParameter("po_po_line", poItem.getPoLine());

        List<Object[]> specificCriteriaList = query.list();
        
        return specificCriteriaList.isEmpty() == false;
    }
    
    private boolean hasCommonCriteriaByClauseForRiWarning(String poNumber, GBusinessUnit businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT 1 from ri_po_line_item_clause plc, ri_clause_to_crit ctc, ri_comm_crit cc ");
        sql.append(" where 1 = 1 ");
        sql.append(" and plc.business_unit in (:BU, :MB) ");
        if (poNumber != null) {
            sql.append(" and  plc.po_number = :po_number ");
        }
        sql.append(" and plc.clause_code = ctc.clause_code ");
        sql.append(" and ctc.business_unit in (:BU, :MB) ");
        sql.append(" and  ctc.crit_code = cc.crit_code ");
        sql.append(" and  ctc.business_unit = cc.business_unit ");
        sql.append(" and  cc.date_approved is not null;");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MB", businessUnit.getParentBu());
        
        if (poNumber != null) {
            query.setParameter("po_number", poNumber);
        }

        List<Object[]> commonCriteriaList = query.list();
        
        return commonCriteriaList.isEmpty() == false;
    }
    
    private boolean hasCommonCriteriaByCommodityCodeForRiWarning(String comm_ref_num, GBusinessUnit businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT 1 from ri_comm_to_crit comtc, ri_comm_crit cc ");
        sql.append(" where 1 = 1 ");
        sql.append(" and comtc.business_unit in (:BU, :MB) ");
        sql.append(" and comtc.crit_code = cc.crit_code ");
        sql.append(" and  comtc.business_unit = cc.business_unit ");
        if (comm_ref_num != null) {
            sql.append(" and  comtc.comm_ref_num = :comm_ref_num ");
        }
        sql.append(" and  cc.date_approved is not null;");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MB", businessUnit.getParentBu());
        
        if (comm_ref_num != null) {
            query.setParameter("comm_ref_num", comm_ref_num);
        }

        List<Object[]> commonCriteriaList = query.list();
        
        return commonCriteriaList.isEmpty() == false;
    }
    
    private boolean hasCommonCriteriaByPartGroupForRiWarning(String part_group, GBusinessUnit businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT 1 from ri_pgrp_to_crit pgrptc, ri_comm_crit cc ");
        sql.append(" where 1 = 1 ");
        sql.append(" and pgrptc.business_unit in (:BU, :MB) ");
        sql.append(" and pgrptc.crit_code = cc.crit_code ");
        sql.append(" and  pgrptc.business_unit = cc.business_unit ");
        if (part_group != null) {
            sql.append(" and  pgrptc.part_group = :part_group ");
        }
        sql.append(" and  cc.date_approved is not null;");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MB", businessUnit.getParentBu());
        
        if (part_group != null) {
            query.setParameter("part_group", part_group);
        }

        List<Object[]> commonCriteriaList = query.list();
        
        return commonCriteriaList.isEmpty() == false;
    }

    private List<Object[]> getPartDetailsForRiWarning(GBusinessUnit businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT im.part_number, im.part_group, im.part_desc, im.model_number, im.date_modified, im.COMM_REF_NUM, im.business_unit, im.part_revision ");
        sql.append(" from G_ITEM_MASTER im ");
        sql.append(" where 1=1 ");
        sql.append(" and (select COUNT(PO_NUMBER) FROM RI_PO_LINE_ITEM ri where ri.PART_NUMBER = im.PART_NUMBER and ri.BUSINESS_UNIT = im.BUSINESS_UNIT) = 0 ");
        sql.append(" and im.ri_planning_required = 'T' and im.INSP_REQUIRED = 'T' ");
        sql.append(" and im.business_Unit in (:BU, :MB) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MB", businessUnit.getParentBu());

        List<Object[]> poDetailList = query.list();
        return poDetailList;
    }

    private List<Object[]> getPoForRiWarning(GBusinessUnit businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT im.part_number, im.part_group, im.part_desc, im.model_number, im.date_modified, im.COMM_REF_NUM, im.business_unit, im.part_revision ");
        sql.append(" from G_ITEM_MASTER im ");
        sql.append(" where 1=1 ");
        sql.append(" and (select COUNT(PO_NUMBER) FROM RI_PO_LINE_ITEM ri where ri.PART_NUMBER = im.PART_NUMBER and ri.BUSINESS_UNIT = im.BUSINESS_UNIT and ri.po_line_status = 'O') > 0 ");
        sql.append(" and im.ri_planning_required = 'T' and im.INSP_REQUIRED = 'T' ");
        sql.append(" and im.business_Unit in (:BU, :MB) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MB", businessUnit.getParentBu());

        List<Object[]> poDetailList = query.list();
        return poDetailList;
    }

    private List<Object[]> getPoDetailsForRiWarning(GBusinessUnit businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT po.business_unit, po.part_number, po.part_revision, po.supplier, po.site_code, po.po_number, po.po_line, ");
        sql.append(" im.comm_ref_num, im.part_group, im.part_desc, im.model_number, im.date_modified ");
        sql.append(" from ri_po_line_item po, g_item_master im ");
        sql.append(" where 1 = 1 ");
        sql.append(" and po.business_Unit in (:BU, :MB) ");
        sql.append(" and po.part_number = im.part_number ");
        sql.append(" and po.po_line_status = 'O' ");
        sql.append(" and po.insp_required = 'T' ");
        sql.append(" and im.ri_planning_required = 'T';");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MB", businessUnit.getParentBu());

        List<Object[]> poDetailList = query.list();
        return poDetailList;
    }

    private TEmailOptions getEmailOptions(String businessUnit) throws Exception {
        AgentInfoDTO agentInfo = interfaceDao.getAgentInfo(businessUnit, "CRONS", "EMAIL", "CRONS");
        TEmailOptions emailOptions = new TEmailOptions();
        if (agentInfo != null && agentInfo.getAgentOptions() != null && agentInfo.getAgentOptions().tEmailOptions != null) {
            emailOptions = agentInfo.getAgentOptions().tEmailOptions;
        }
        return emailOptions;
    }

}

// LINT_TAG E5468497E0FC6623FF594A17553B1F4D6B0633D507D2195C3AC09980469B0B68
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;
//
//import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
//import com.tiptech.tipqadatamodel.dao.InterfaceSAPToTipQaDAO;
//import com.tiptech.tipqadatamodel.domain.StgCommCode;
//import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
//import com.tiptech.tipqadatamodel.dto.SAPAgentProcessRequestDTO;
//import com.tiptech.tipqadatamodel.util.AgentLog;
//import com.tiptech.tipqadatamodel.util.AgentUtil;
//import com.tiptech.tipqadatamodel.util.EnumTypes;
//import com.tiptech.tipqaservices.interfaces.TipQaCommodity;
////import java.net.InetAddress;
////import java.sql.SQLException;
////import static java.util.Objects.isNull;
////import javax.annotation.PostConstruct;
////import javax.annotation.PreDestroy;
//import javax.jws.WebService;
//import javax.servlet.ServletContext;
//import javax.ws.rs.Consumes;
//import javax.ws.rs.Produces;
////import javax.xml.ws.Endpoint;
//import org.apache.logging.log4j.LogManager;
//import org.apache.logging.log4j.Logger;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.context.annotation.Scope;
//import org.springframework.stereotype.Service;
////import org.springframework.util.SocketUtils;
//
///**
// *
// * @author mob
// */
//@Service(value = "TipQaCommodityAgent")
//@Scope("singleton")
//@WebService(endpointInterface = "com.tiptech.tipqaservices.interfaces.TipQaCommodity")
//public class TipQaCommodityAgent implements TipQaCommodity {
//
//    final static Logger logger = LogManager.getLogger(TipQaCommodityAgent.class);
//
//
//    @Autowired
//    ServletContext context;
//
//    @Autowired
//    InterfaceSAPToTipQaDAO interfaceSAPToTipQaDAO;
//
//    @Autowired
//    InterfaceDAO interfaceDAO;
//
//    @Autowired
//    private AgentLog agentLog;
//
///** @TODO: creating the endpoint instance causes tomcat to hang on shutdown! */
////    private static Endpoint epSAPAgent = null;
//
////    @PostConstruct
////    public void publishSAPService() throws SQLException {
////        if (isNull(epSAPAgent)) {
////            try {
////                String wsName = InetAddress.getLocalHost().getHostName();
////
////                /** @TODO: This is not working for some reason, getting the property name back in return!
////                String wsPort = PropertyUtil.getSystemPropertiesValue("SAP_WEB_SERVICE_PORT"); */
////
////                int wsPort = SocketUtils.findAvailableTcpPort();
////
////                logger.info("wsNameSAP: " + wsName + "; wsPort: " + wsPort);
////
////                epSAPAgent = Endpoint.create(this);
////
////                epSAPAgent.publish("http://" + wsName + ":" + wsPort + "/TipQaCommodity", this);
////            } catch (Exception ex) {
////                logger.error("Exception in publishSAPAgent: " + ex.getMessage());
////            }
////        }
////    }
////
////    @PreDestroy
////    public void unpublishSAPService() {
////        if (!isNull(epSAPAgent)) {
////            epSAPAgent.stop();
////        }
////    }
//
//    @Produces("application/xml")
//    @Consumes("application/xml")
//    @Override
//    public Boolean processCommodity(StgCommCode commodity) throws Exception {
//        logger.info(commodity.toString());
//
//        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo("M15", "SAP", "Certifications", "QATOSAP");
//
//        Boolean response = false;
//        long logId = 0L;
//        try {
//            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Commodity interface to staging",true);
//          //  response = interfaceSAPToTipQaDAO.processAgentCommodity(agentInfo, commodity, logId);
//            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Completed Commodity interface to staging",true);
//        } catch (Exception e) {
//            String stackTrace =  AgentUtil.getStackTraceMessage(e);
//            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceSAPToTipQaService.processAgentCommodity Exception: " + e.getMessage(), stackTrace);
//            logger.error(e.getMessage());
//        }
//
//        return response;
//    }
//
//    //for debugging only!
//    public Boolean processCommodity(SAPAgentProcessRequestDTO request)  throws Exception {
//        Boolean response = false;
//        StgCommCode commodity = new StgCommCode();
//        commodity.setCommRefNum(request.getCommRefNum());
//        commodity.setCommDesc(request.getCommRefDesc());
//        response = processCommodity(commodity);
//
//        return response;
//    }
//
//}

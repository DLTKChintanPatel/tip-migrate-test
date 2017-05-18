/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.listener;

//import com.tiptech.tipqaservices.service.ThreadExecutorService;
import com.tiptech.tipqaservices.service.TransactionManagementService;
import java.io.File;
import java.util.HashMap;
import java.util.Map;
import javax.servlet.ServletContext;
import javax.servlet.ServletContextEvent;
import javax.servlet.ServletContextListener;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.context.support.WebApplicationContextUtils;
import org.w3c.dom.Document;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;


@RestController(value = "TipServletContextListener")
public class TipServletContextListener implements ServletContextListener{
    
    final static Logger logger = LogManager.getLogger(TipServletContextListener.class);
    
    // @Autowired
    // ThreadExecutorService executorService;
     
    @Autowired
    private ServletContext context;
    
    @Autowired
    private TransactionManagementService transactionManagementService;
    
    @Override
    public void contextInitialized(ServletContextEvent sce) {
        logger.info("Context initialized");
        readTransactionDefinitions(sce);
    }

    @Override
    public void contextDestroyed(ServletContextEvent sce) {
 //       executorService.getInstance().shutdownNow();
        logger.info("Context destroyed");
    }

    private void readTransactionDefinitions(ServletContextEvent sce) {
        context = sce.getServletContext();
        String transactionDefinitionFilepath = context.getRealPath("");
        try{
            File transactionDefinitions = new File(transactionDefinitionFilepath + File.separator+"WEB-INF"+File.separator+"transactionDefinitions.xml");
            
            DocumentBuilderFactory dbFactory = DocumentBuilderFactory.newInstance();
            DocumentBuilder dBuilder = dbFactory.newDocumentBuilder();
            Document doc = dBuilder.parse(transactionDefinitions);
            doc.getDocumentElement().normalize();

            NodeList nodeList = doc.getElementsByTagName("*");
            transactionManagementService = WebApplicationContextUtils.getRequiredWebApplicationContext(context).getBean(TransactionManagementService.class);
            Map<String, Boolean> definitionMap = new HashMap<String, Boolean>();
            for (int i = 0; i < nodeList.getLength(); i++) {
                Node node = nodeList.item(i);
                if (node.getNodeType() == Node.ELEMENT_NODE && !node.hasAttributes()) {
                     logger.info("Module: " + node.getNodeName() + " = " + node.getTextContent());
                     String key = node.getNodeName();
                     Boolean value = Boolean.valueOf(node.getTextContent());
                     definitionMap.put(key, value);
                }
            }
            transactionManagementService.setTransactionDefinitions(definitionMap); 
        }catch(Exception e){
            e.printStackTrace();
            logger.info("Error in parsing transactionDefinitions.xml");
        }
    }
    
}

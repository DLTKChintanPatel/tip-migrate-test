// LINT_TAG 42C7BD3542312E7CBBF9DDE3DC35AC2AF32E2DA020FD09D070EA8C365E0C1067
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.listener;

//import com.tiptech.tipqaservices.service.ThreadExecutorService;

import com.tiptech.tipqaservices.service.TransactionManagementService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.context.support.WebApplicationContextUtils;
import org.w3c.dom.Document;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

import jakarta.servlet.ServletContext;
import jakarta.servlet.ServletContextEvent;
import jakarta.servlet.ServletContextListener;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.File;
import java.sql.Driver;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;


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
        for (Driver driver: Collections.list(DriverManager.getDrivers())) {
            if (driver.getClass().getClassLoader() == sce.getServletContext().getClassLoader()) {
                try {
                    DriverManager.deregisterDriver(driver);
                } catch (SQLException ex) {
                    // Continue
                }
            }
        }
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

//            // Create the dispatcher servlet's Spring application context
//            AnnotationConfigWebApplicationContext dispatcherContext = new AnnotationConfigWebApplicationContext();
//            dispatcherContext.register(MultipartConfiguration.class);
//
//            //HOW CAN I ASSOCIATE THIS CONFIG WITH MY DISPATCHER SERVLET?
//            DispatcherServlet dispatcherServlet = new DispatcherServlet(dispatcherContext);
//
//            ServletRegistration.Dynamic dispatcher =
//                    context.addServlet("dispatcher", dispatcherServlet);
//            dispatcher.setLoadOnStartup(1);
//            dispatcher.addMapping("/*");
//
//            MultipartConfigElement multipartConfigElement = new MultipartConfigElement("C:\\temp");
//
//            dispatcher.setMultipartConfig(multipartConfigElement);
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

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.listener;

//import com.tiptech.tipqaservices.service.ThreadExecutorService;
import javax.servlet.ServletContextEvent;
import javax.servlet.ServletContextListener;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;


@RestController(value = "TipServletContextListener")
public class TipServletContextListener implements ServletContextListener{
    
    final static Logger logger = LogManager.getLogger(TipServletContextListener.class);
    
    // @Autowired
    // ThreadExecutorService executorService;
            
    @Override
    public void contextInitialized(ServletContextEvent sce) {
        logger.info("Context initialized");
    }

    @Override
    public void contextDestroyed(ServletContextEvent sce) {
 //       executorService.getInstance().shutdownNow();
        logger.info("Context destroyed");
    }
    
}

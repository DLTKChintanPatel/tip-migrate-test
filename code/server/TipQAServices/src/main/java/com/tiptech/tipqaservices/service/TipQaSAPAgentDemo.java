// LINT_TAG 86D1E5D5C18F648A603F98AF864AA042C023AAD58301A043862F80D65A9BFBC0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import java.net.InetAddress;
import static java.util.Objects.isNull;
import javax.xml.ws.Endpoint;
import org.springframework.util.SocketUtils;

/**
 *
 * @author mob
 */
public class TipQaSAPAgentDemo {
    
    private static TipQaCommodityAgentDemo sapAgent = null;

    public static void main(String[] args){
        if (isNull(sapAgent)) {
            try {
                String wsName = InetAddress.getLocalHost().getHostName();
                int availablePort = SocketUtils.findAvailableTcpPort();  //9999
                System.out.println("serverNameWS: " + wsName + "; availablePort: " + availablePort);
                sapAgent = new TipQaCommodityAgentDemo();
                Endpoint.publish("http://" + wsName + ":" + availablePort + "/TipQaCommodity", sapAgent);
            } catch (Exception ex) {
                System.err.println("Exception in TipQaSAPAgentDemo: " + ex.getMessage());
            }
        }
    }
    
}

// LINT_TAG 392ACD8A2E25D14EB68775ABBCFDB9D26DD24494532B52BE891A3C66F14FEB7E
package com.tiptech.tipqadatamodel.util;

import java.math.BigDecimal;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.util.Date;

/**
 * @author touhid
 */
public class NodeStatus {
    private static String ip;
    private static int port;
    private static long aliveSince;

    public NodeStatus() throws UnknownHostException {
        NodeStatus.ip = InetAddress.getLocalHost().getHostAddress();
        NodeStatus.port = 8080;
        NodeStatus.aliveSince = new Date().getTime();
    }

    public static long getNodeId() {
        return new BigDecimal(aliveSince + ip.replaceAll("[.]", "") + port).longValue();
    }

    public static String getIP(){
        return NodeStatus.ip;
    }

    public static int getPort(){
        return NodeStatus.port;
    }

    public static long isAliveSince() {
        return NodeStatus.aliveSince;
    }
}
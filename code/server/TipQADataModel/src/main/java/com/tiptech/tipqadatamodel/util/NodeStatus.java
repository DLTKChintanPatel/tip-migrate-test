// LINT_TAG 4C76CB30FFF9BBE3D6F08589BF50A5C92D755A16C4CE425F9D8A596B2F520402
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

    static {
        try {
            ip = InetAddress.getLocalHost().getHostAddress();
        } catch (UnknownHostException ignored) {

        }
        NodeStatus.port = 8080;
        NodeStatus.aliveSince = new Date().getTime();
    }

    public static long getNodeId() {
        return new BigDecimal(NodeStatus.aliveSince + NodeStatus.ip.replaceAll("[.]", "") + NodeStatus.port).longValue();
    }

    public static String getIP() {
        return NodeStatus.ip;
    }

    public static int getPort() {
        return NodeStatus.port;
    }

    public static long isAliveSince() {
        return NodeStatus.aliveSince;
    }
}
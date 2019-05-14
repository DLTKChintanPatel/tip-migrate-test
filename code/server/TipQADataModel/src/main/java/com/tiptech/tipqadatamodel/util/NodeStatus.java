// LINT_TAG E7478B6723E06996BE8989DB8C179EEC0C8D5F6AECF3E1C85467A46201DFB1
package com.tiptech.tipqadatamodel.util;

import java.util.Date;
import java.util.UUID;

/**
 * @author touhid
 */
public class NodeStatus {
    private static String id = UUID.randomUUID().toString();
    private static Date aliveSince = new Date();

    public static String getNodeId() {
        return NodeStatus.id;
    }

    public static Date isAliveSince() {
        return NodeStatus.aliveSince;
    }
}
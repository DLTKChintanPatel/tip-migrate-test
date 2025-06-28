// LINT_TAG B63404EF16AF6ED4958307AAFD1EC2B3B086DB130FDBF58C7680D437B66894C0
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
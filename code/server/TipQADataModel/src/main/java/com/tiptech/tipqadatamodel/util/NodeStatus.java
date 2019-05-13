// LINT_TAG A066363341B8236A79798613977ADECD47A627191FA224C843880669B3D9E3CA
package com.tiptech.tipqadatamodel.util;

import java.util.Date;
import java.util.UUID;

/**
 * @author touhid
 */
public class NodeStatus {
    private static String id = UUID.randomUUID().toString();
    private static long aliveSince = new Date().getTime();

    public static String getNodeId() {
        return NodeStatus.id;
    }

    public static long isAliveSince() {
        return NodeStatus.aliveSince;
    }
}
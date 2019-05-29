// LINT_TAG 971C8B18CA6A528E29D7210C9A127265EAEAAB50C09B6C04B7A5E47B34FB231F
package com.tiptech.tipqadatamodel.util;

import java.util.HashMap;
import java.util.Map;
import org.springframework.context.annotation.Scope;

@Scope("singleton")
public class NextIdGeneratorFactory {

    private static volatile Map tableMap = new HashMap();

    public synchronized NextIdGenerator getNextIdGenerator(String tableName, String businessUnit, String fieldId) {
        NextIdGenerator nextIdGenerator = null;
        StringBuilder sb = new StringBuilder(128);
        sb.append(tableName);
        sb.append("-");
        sb.append(businessUnit);
        sb.append("-");
        sb.append(fieldId);
        String tableMapKey = sb.toString();
        if (tableMap.containsKey(tableMapKey)) {
            nextIdGenerator = (NextIdGenerator) tableMap.get(tableMapKey);
        } else {
            nextIdGenerator = new NextIdGenerator(tableName, businessUnit, fieldId);
            tableMap.put(tableMapKey, nextIdGenerator);
        }
        return nextIdGenerator;
    }
}

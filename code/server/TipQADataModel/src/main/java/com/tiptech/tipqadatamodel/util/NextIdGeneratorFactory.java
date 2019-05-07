// LINT_TAG 86538358DBA7FDF62BF00471500C06D0343EA0C76EB76D12BBA32E1B0030DE6A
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

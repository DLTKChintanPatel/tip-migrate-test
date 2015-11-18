package com.tiptech.tipqadatamodel.util;

import java.util.HashMap;
import java.util.Map;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;

@Scope("singleton")
public class NextIdGeneratorFactory {

    @Autowired
    private SessionFactory sessionFactory;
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
            nextIdGenerator = new NextIdGenerator(tableName, businessUnit, fieldId, sessionFactory);
            tableMap.put(tableMapKey, nextIdGenerator);
        }
        return nextIdGenerator;
    }
}

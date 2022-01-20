// LINT_TAG 459956DFDF2E8AFA64568114869215C9473DCC22DA7293238E092F6F095A2673
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.metamodel.spi.MetamodelImplementor;
import org.hibernate.persister.entity.AbstractEntityPersister;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Repository(value = "UtilDAO")
@Transactional
public class UtilDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(UtilDAO.class);
    
    /**
     * @return 
     * @throws java.sql.SQLException
     */
    public Date getDatabaseDateTime() {
        //this method is deprecated. please use getCurrentUTCDate.
        Session session = sessionFactory.getCurrentSession();
        return getDatabaseDateTime(session);
    }

    public Date getDatabaseDateTime(Session session) {
        //this method is deprecated. please use getCurrentUTCDate.
        String tsString = null;
        Date currentDate = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("SELECT TO_CHAR(systimestamp, 'YYYY-MM-DD HH24:MI:SS') FROM DUAL");
            } else {
                sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            }
            NativeQuery query = session.createNativeQuery(sql.toString());

            tsString = (String) query.uniqueResult();

        } catch (Throwable th) {
            th.printStackTrace();
            logger.error("Error encountered while trying to get the DB date", th);
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            currentDate = new Date(ts.getTime());
        }
        return currentDate;
    }
    
    public Date getDBCurrentDateForCountdown() {
        String tsString = null;
        Date currentDate = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            
            sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            logger.debug("SQL query is : " + sql.toString());

            tsString = (String) query.uniqueResult();
            logger.debug("SQL query result is : " + tsString);

        } catch (Throwable th) {
            th.printStackTrace();
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            currentDate = new Date(ts.getTime());
        }
        return currentDate;
    }
    
    public <T> List<String> getColumnsForEntity(Class<T> domain) {
        MetamodelImplementor metamodel = (MetamodelImplementor) sessionFactory.getMetamodel();
        AbstractEntityPersister aep = ((AbstractEntityPersister) metamodel.entityPersister(domain));
        String[] properties = aep.getPropertyNames();
        List<String> columnList = new ArrayList<>();
        for (int nameIndex = 0; nameIndex != properties.length; nameIndex++) {
            String[] columns = aep.getPropertyColumnNames(nameIndex);
            if (columns != null && columns.length > 0) {
                columnList.add(columns[0]);
            }
        }
        return columnList;
    }

    /*Returns declared properties of a object including inherited properties*/
    public List<String> getObjectProperties(Object obj) {
        List<String> result = new ArrayList<>();
        try {
            Class curClass = obj.getClass();
            while (!curClass.getSimpleName().equals("Object")) {
                Field[] fields = curClass.getDeclaredFields();
                for (Field field : fields) {
                    result.add(field.getName());
                }
                curClass = curClass.getSuperclass();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    /*Return a map of properties to setter/getter method index in Method array
        returns getter method if methodType = get and
        setter method if methodType = set
    * */
    public Map<String, Method> getPropToMethod(List<String> properties, Method methods[], String methodType) {
        Map<String, Method> result = new HashMap<>();
        try {
            String methodName;
            methodType = methodType.substring(0, 3);
            for (String prop : properties) {
                for (Method method : methods) {
                    methodName = method.getName();
                    if (Objects.equals((methodType + prop).toLowerCase(), methodName.toLowerCase())) {
                        result.put(prop, method);
                        break;
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

    /* Return True/ False after comparing two object
        Comparision will be done by matching each attribute of the object
     */
    public boolean compareTwoSameDomainObject(Object leftEntity, Object rightEntity, List<String> ignoreProperties) throws Exception{
        List<String> sourceObjectProperties = getObjectProperties(leftEntity);
        Method domainMethods[] = leftEntity.getClass().getMethods();
        Map<String, Method> mapSourcePropToGetterMethod = getPropToMethod(sourceObjectProperties, domainMethods,
                "get");

        for(String attribute : sourceObjectProperties) {
            if(ignoreProperties.indexOf(attribute) != -1) {
                continue;
            }
            String valueOfLeftEntity = "";
            String valueOfRightEntity = "";
            valueOfLeftEntity += mapSourcePropToGetterMethod.get(attribute).invoke(leftEntity);
            valueOfRightEntity += mapSourcePropToGetterMethod.get(attribute).invoke(rightEntity);
            if(!valueOfLeftEntity.equals(valueOfRightEntity)){
                return false;
            }
        }
        return true;
    }

    public Date getCurrentUTCDate() {
        return dateUtils.getCurrentUTCDate();
    }

    public String getDatabaseTimeZoneOffset() {
        String offsetString = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("SELECT TO_CHAR(SYSTIMESTAMP, 'TZR') FROM dual");
            } else {
                sql.append("SELECT  FORMAT(SYSDATETIMEOFFSET(), 'zzz')");
            }
            NativeQuery query = session.createNativeQuery(sql.toString());
            offsetString = (String) query.uniqueResult();
        } catch (Exception ex) {
            ex.printStackTrace();
            logger.error("Error encountered while trying to get the DB Timezone Offset", ex);
        }
        return offsetString;
    }

    Long convertBigDecimalToLong(BigDecimal inputValue) {
        if(inputValue == null) {
            return null;
        }
        return inputValue.longValue();
    }
   
}

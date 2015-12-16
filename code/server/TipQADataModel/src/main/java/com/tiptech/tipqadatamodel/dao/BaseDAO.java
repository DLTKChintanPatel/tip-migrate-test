package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.HashSet;
import java.util.Set;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;
import org.springframework.beans.factory.annotation.Autowired;

public class BaseDAO {
    
    @Autowired
    SessionFactory sessionFactory;
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private NextIdGeneratorFactory nextIdGeneratorFactory;
    
    public ZNextId getNext(String tableName, String businessUnit, String fieldId, Session session) {
        return getNext(tableName, businessUnit, fieldId, session, 1);
    }
    
    public ZNextId getNext(String tableName, String businessUnit, String fieldId, Session session, long anIncrement) {
        NextIdGenerator nextIdGenerator = nextIdGeneratorFactory.getNextIdGenerator(tableName, businessUnit, fieldId);
        ZNextId zNextId = nextIdGenerator.getNext(session, anIncrement);
        return zNextId;
    }
    
    public void saveNext(ZNextId zNextId, Session session) {
        session.saveOrUpdate(zNextId);
    }

    // rjw 12/4/15 : For BeanUtils.copyProperties, when we need to ignore null fields on "from" source (see UserDAO.UpdatePassword)
    //  http://stackoverflow.com/questions/19737626/how-to-ignore-null-values-using-springframework-beanutils-copyproperties-solve
    public static String[] getNullPropertyNames (Object source) {
        return PropertyHelper.getNullPropertyNames(source);
    }
}

package com.tiptech.tipqadatamodel.util;

import org.hibernate.type.descriptor.java.JavaType;
import org.hibernate.type.descriptor.jdbc.NCharJdbcType;
import org.hibernate.type.spi.TypeConfiguration;
public class CustomNCharJdbcType extends NCharJdbcType {

    @Override
    public <T> JavaType<T> getJdbcRecommendedJavaTypeMapping(Integer length, Integer scale, TypeConfiguration typeConfiguration) {
        return typeConfiguration.getJavaTypeRegistry().getDescriptor(String.class);
    }

}
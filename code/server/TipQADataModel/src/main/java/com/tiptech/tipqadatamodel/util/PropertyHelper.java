// LINT_TAG F8BAC567C802E243A970E16EE5F11F03B0ED2E8F49CF7F205877EB8E5C10FD99
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.function.BiPredicate;

import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */
public final class PropertyHelper {

    public static String[] getAllPropertyNames(Object anObject) {
        final BeanWrapper src = new BeanWrapperImpl(anObject);
        java.beans.PropertyDescriptor[] pds = src.getPropertyDescriptors();

        Set<String> names = new HashSet<>();
        for(java.beans.PropertyDescriptor pd : pds) {
            names.add(pd.getName());
        }
        String[] result = new String[names.size()];
        return names.toArray(result);    
    }

    public static boolean isModified(Object original, Object potentiallyUpdated, String... properties) {
        return isModified(original, potentiallyUpdated, false, properties);
    }
    
    //lgh - 12/16/2015: NOTE: The properies must match in Type or CopyProperties could have set one to null.
    public static boolean isModified(Object original, Object potentiallyUpdated, boolean isIncludedPropertiesOnly, String... properties) {
        boolean isSame = true;
        
        final BeanWrapper src = new BeanWrapperImpl(original);
        java.beans.PropertyDescriptor[] originalProperties = src.getPropertyDescriptors();
        
        final BeanWrapper updated = new BeanWrapperImpl(potentiallyUpdated);
        
        assert properties.length < originalProperties.length;
        int length = originalProperties.length - properties.length; 
        List<java.beans.PropertyDescriptor> descriptors = new ArrayList(length);
        
        for (java.beans.PropertyDescriptor pd: originalProperties) {
            boolean isFound = false;
            for(String propertyName: properties) {
                isFound = (propertyName.equalsIgnoreCase(pd.getName())); 
                 
                if (isFound) {
                    break;
                }
            }
            
            if (isFound && isIncludedPropertiesOnly) {
                descriptors.add(pd);
            } else if (!isFound && !isIncludedPropertiesOnly) {
                descriptors.add(pd);
            }
        }

        for(java.beans.PropertyDescriptor pd: descriptors) {
            Object srcValue = src.getPropertyValue(pd.getName());
            Object updatedValue = updated.getPropertyValue(pd.getName());
            Class aType = src.getPropertyType(pd.getName());
            
            isSame = Objects.equals(srcValue, updatedValue); //lgh: checks nulls too
            
            if (aType.getSimpleName().equals("String") && !isSame) {    //Double check for null and empty string
                String srcString = (String) srcValue;
                String updatedString = (String) updatedValue;
                if (StringHelper.isNullorEmpty(srcString) && StringHelper.isNullorEmpty(updatedString)) {
                    isSame = true;
                }
            }
            
            if (aType.getSimpleName().equals("BigDecimal") && !isSame) {
                BigDecimal srcDecimal = (BigDecimal) srcValue;
                BigDecimal updatedDecimal = (BigDecimal) updatedValue;
                
                if (!isNull(srcValue) && !isNull(updatedValue)) {
                    isSame = (srcDecimal.compareTo(updatedDecimal) == 0); //lgh: double checks in case precision differs
                } else {
                    isSame = false; //lgh: only one is null, since if they were both, we wouldn't be here
                }
            }
            
            //If we don't use this, It compares timestamp with date which returns incorrect response
            if (aType.getSimpleName().equals("Date") && !isSame) {
                Date srcDate = (Date) srcValue;
                Date updatedDate = (Date) updatedValue;
                if (!isNull(srcValue) && !isNull(updatedValue)) {
                    isSame = (srcDate.compareTo(updatedDate) == 0); 
                } else {
                    isSame = false;
                }
            }

            if (!isSame) {
                break;
            }
        }

        return !isSame;
    }

    public static <T> T consolidateSecurityProperties(List<T> pwAdmins, Class<T> aClassType) throws Exception {
        if (pwAdmins.isEmpty()) {
            return null;
        }
        
        Object consolidated = aClassType.getDeclaredConstructor().newInstance();

        BeanWrapper newPwAdmin = new BeanWrapperImpl(consolidated);
        List restrictiveFields = getPwAdminRestrictiveFields(aClassType);
        //java.beans.PropertyDescriptor[] newPds = newPwAdmin.getPropertyDescriptors();
        
        for (T pwAdmin: pwAdmins) {
            BeanWrapper src = new BeanWrapperImpl(pwAdmin);
            java.beans.PropertyDescriptor[] pds = src.getPropertyDescriptors();
            
            for (java.beans.PropertyDescriptor pd: pds) {
                Object srcValue = src.getPropertyValue(pd.getName());
                Object consolidatedValue = newPwAdmin.getPropertyValue(pd.getName());
                Class consolidatedType = newPwAdmin.getPropertyType(pd.getName());
                
                //lgh - 12/16/2015: initializes values, if there is only one object these are the values.
                if (isNull(consolidatedValue)) {
                    newPwAdmin.setPropertyValue(pd.getName(), srcValue);
                    continue;
                }
                
                if (consolidatedType.getSimpleName().equals("String") || consolidatedType.getSimpleName().equals("long")) {
                    String srcString = consolidatedType.getSimpleName().equals("long") ? String.valueOf(srcValue) : (String) srcValue;
                    String consolidatedString = consolidatedType.getSimpleName().equals("long") ? String.valueOf(consolidatedValue) : (String) consolidatedValue;
                    
                    if (org.apache.commons.lang3.StringUtils.isNumeric(srcString)) {
                        int srcInt = org.apache.commons.lang3.StringUtils.isNotBlank(srcString) ? Integer.parseInt(srcString) : 0;
                        int consolidatedInt;
                        
                        if (org.apache.commons.lang3.StringUtils.isNumeric(consolidatedString)) {
                            consolidatedInt = org.apache.commons.lang3.StringUtils.isNotBlank(consolidatedString) ? Integer.parseInt(consolidatedString) : 0;
                        } else {
                            consolidatedInt = 0;
                        }
                        
                        if (srcInt > consolidatedInt) {
                            newPwAdmin.setPropertyValue(pd.getName(), srcValue);
                        }
                    } else {
                        if(!restrictiveFields.isEmpty() && restrictiveFields.indexOf(pd.getName()) > -1) {
                            if("F".equals(srcValue) && (!"F".equals(consolidatedValue))) {
                                newPwAdmin.setPropertyValue(pd.getName(), srcValue);
                            }
                        } else if ("T".equals(srcValue) && (!"T".equals(consolidatedValue))) {
                            newPwAdmin.setPropertyValue(pd.getName(), srcValue);
                        }
                        
                        if ("A".equals(srcValue) && (!"A".equals(consolidatedValue))) {
                            newPwAdmin.setPropertyValue(pd.getName(), srcValue);
                        }
                    }
                } 
            }
        }

        return (T) consolidated;
    }

    // rjw 12/4/15 : For BeanUtils.copyProperties, when we need to ignore null fields on "from" source (see UserDAO.UpdatePassword)
    //  http://stackoverflow.com/questions/19737626/how-to-ignore-null-values-using-springframework-beanutils-copyproperties-solve
    public static Set<String> getNullPropertyNamesSet (Object source) {
        final BeanWrapper src = new BeanWrapperImpl(source);
        java.beans.PropertyDescriptor[] pds = src.getPropertyDescriptors();

        Set<String> emptyNames = new HashSet<String>();
        for(java.beans.PropertyDescriptor pd : pds) {
            Object srcValue = src.getPropertyValue(pd.getName());
            if (srcValue == null) {
                emptyNames.add(pd.getName());
            }
        }
        
        return emptyNames;
    }
    
    public static String[] getNullPropertyNames (Object source) {
        final BeanWrapper src = new BeanWrapperImpl(source);
        java.beans.PropertyDescriptor[] pds = src.getPropertyDescriptors();

        Set<String> emptyNames = new HashSet<String>();
        for(java.beans.PropertyDescriptor pd : pds) {
            Object srcValue = src.getPropertyValue(pd.getName());
            if (srcValue == null) {
                emptyNames.add(pd.getName());
            }
        }
        String[] result = new String[emptyNames.size()];
        return emptyNames.toArray(result);
    }

    public static void copyProperties(Object source, Object target) {
        copyProperties(source, target, null);
    }
    
    public static void copyProperties(Object source, Object target, String[] ignoreProperties) {
        BeanUtils.copyProperties(source, target, ignoreProperties);
    }

    // Builds the ignore-properties array for a partial update copy
    public static String[] computeIgnoredProperties(Object source, Set<String> presentFields, String... extraIgnored) {
        Set<String> ignored = new HashSet<String>();
        if (extraIgnored != null) {
            for (String p : extraIgnored) {
                if (p != null) {
                    ignored.add(p);
                }
            }
        }
        if (source != null && presentFields != null && !presentFields.isEmpty()) {
            for (String prop : getAllPropertyNames(source)) {
                if (!presentFields.contains(prop)) {
                    ignored.add(prop);
                }
            }
        }
        return ignored.toArray(new String[0]);
    }
    
    //case insensitive compare of property names. if there is more than one property that differs only by case the first matched will be used.
    public static <T> boolean checkPropertyValueByName(Object anObject, String aPropertyName, T aValue) {
        final BeanWrapper src = new BeanWrapperImpl(anObject);
        java.beans.PropertyDescriptor[] pds = src.getPropertyDescriptors();
        String validName = "";
        
        for (java.beans.PropertyDescriptor pd : pds) {
            if (pd.getName().equalsIgnoreCase(aPropertyName)) {
                validName = pd.getName();
                break;
            }
        }
        
        Object testValue = src.getPropertyValue(validName);
        
        return aValue.equals(testValue);
    }

    public static List<String> getPropertyNamesByCondition(Object source, BiPredicate<String, Object> conditionLambda) {
        final BeanWrapper src = new BeanWrapperImpl(source);
        java.beans.PropertyDescriptor[] pds = src.getPropertyDescriptors();

        Set<String> propertyNames = new HashSet<String>();
        for(java.beans.PropertyDescriptor pd : pds) {
            String propertyName = pd.getName();
            Object propertyValue = src.getPropertyValue(pd.getName());
            if (conditionLambda.test(propertyName, propertyValue)) {
                propertyNames.add(pd.getName());
            }
        }

        return new ArrayList<String>(propertyNames);
    }

    public static BigDecimal convertFloatToBigDecimal(Object source){
        Number objToNumberValue = ((Number)source);
        BigDecimal numberToBigDecimalValue = ((objToNumberValue == null) ? null : new BigDecimal( objToNumberValue.toString() ));
        return numberToBigDecimalValue;
    }

    public static <T> List getPwAdminRestrictiveFields(Class<T> aClassType) {
        List restrictiveFields = new ArrayList();

        EnumTypes.PW_ADMIN pwAdminType= EnumTypes.PW_ADMIN.from(aClassType.getSimpleName());

        if (pwAdminType != null) {
            switch (pwAdminType) {
                case AM_PW_ADMIN:
                    restrictiveFields.add("alwAssignedToEditOnly");
                    break;
                default:
                    
            }
        }

        return restrictiveFields;
    }
    
}

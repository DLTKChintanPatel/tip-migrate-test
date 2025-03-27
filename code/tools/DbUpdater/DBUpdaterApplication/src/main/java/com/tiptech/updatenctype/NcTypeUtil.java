package com.tiptech.updatenctype;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dto.ChildBuResponseDTO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GSecToNcType;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeExt;
import com.tiptech.tipqadatamodel.domain.NcTypeExtHist;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.util.GetSessionFactoryForConfiguration;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;


public class NcTypeUtil {

    private SessionFactory sessionFactory;
    private Session session;

    public void migrateNcTypesFromMbuBu(ConnectionSettings connectionSettings) {
        sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
        List<NcType> ncTypesInMbuBu = getNcTypesImportedInMbuBu();
        List<NcType> ncTypesToCreate = new ArrayList<>();
        List<NcTypeHist> ncTypeHistToCreate = new ArrayList<>();

        for (NcType ncType: ncTypesInMbuBu) {
            List<NcTypeHist> ncTypeHistMbu = getNcTypeHistData(ncType.getTypeCode(), ncType.getBusinessUnit());
            if (ListUtils.isListNullOrEmpty(ncTypeHistMbu) || isNull(ncType.getNcTypeExt())) {
                // bad data. No need to migrate
                continue;
            }
            NcTypeExtDTO ncTypeExtDTO = new NcTypeExtDTO();
            String[] propertiesToIgnore = new String[]{"ncTypePk"};
            BeanUtils.copyProperties(ncType, ncTypeExtDTO, propertiesToIgnore);
            List<ChildBuResponseDTO>  childBuList = getChildBuHavingNcRecordOfMbuNcType( ncType.getBusinessUnit(), ncType.getTypeCode());
            for (ChildBuResponseDTO childBu: childBuList) {
                NcType ncTypeForCbu = getNewNcTypeForChildBu(childBu, ncTypeExtDTO);
                for (NcTypeHist ncTypeHist: ncTypeHistMbu) {
                    NcTypeHist newNcTypeHist = new NcTypeHist();
                    BeanUtils.copyProperties(ncTypeHist, newNcTypeHist, new String[]{"ncTypeHistPk"});
                    newNcTypeHist.setBusinessUnit(childBu.getBusinessUnit());
                    updateNcTypeExtHist(ncTypeHist, newNcTypeHist);
                    ncTypeHistToCreate.add(newNcTypeHist);
                }
                updateNcTypeExt(ncType, ncTypeForCbu);
                ncTypesToCreate.add(ncTypeForCbu);
            }
        }
        saveObjects(ncTypesToCreate);
        saveObjects(ncTypeHistToCreate);
        deleteMbuNcTypes(ncTypesInMbuBu);
        deleteNcTypeRelationsWithSecGrp(ncTypesInMbuBu);
        sessionFactory.close();
    }

    private void updateNcTypeExt(NcType ncTypeForMbu, NcType ncTypeForCbu) {
        String[] propertiesToIgnore = new String[]{"ncTypePk"};
        NcTypeExt ncExt = new NcTypeExt();
        NcTypeExtDTO ncTypeExtDTO = new NcTypeExtDTO();
        BeanUtils.copyProperties(ncTypeForMbu.getNcTypeExt(), ncTypeExtDTO, propertiesToIgnore);
        BeanUtils.copyProperties(ncTypeExtDTO, ncExt, propertiesToIgnore);
        ncExt.setBusinessUnit(ncTypeForCbu.getBusinessUnit());
        ncTypeForCbu.setNcTypeExt(ncExt);
        ncExt.setNcType(ncTypeForCbu);
    }

    private void updateNcTypeExtHist(NcTypeHist ncTypeHistForMbu, NcTypeHist ncTypeHistForCbu) {
        String[] propertiesToIgnore = new String[]{"ncTypeHistPk"};
        NcTypeExtHist ncExtHist = new NcTypeExtHist();
        BeanUtils.copyProperties(ncTypeHistForMbu.getNcTypeExtHist(), ncExtHist, propertiesToIgnore);
        ncExtHist.setBusinessUnit(ncTypeHistForCbu.getBusinessUnit());

        ncTypeHistForCbu.setNcTypeExtHist(ncExtHist);
        ncExtHist.setNcTypeHist(ncTypeHistForCbu);
    }

    private NcType getNewNcTypeForChildBu(ChildBuResponseDTO childBu, NcTypeExtDTO ncTypeDTO) {
        NcType ncTypeCbu = new NcType();
        String[] propertiesToIgnore = new String[]{"ncTypePk"};
        BeanUtils.copyProperties(ncTypeDTO, ncTypeCbu, propertiesToIgnore);
        ncTypeCbu.setWhoModified("System");
        ncTypeCbu.setUseEmailForNc(childBu.getUseEmailForNc());
        ncTypeCbu.setBusinessUnit(childBu.getBusinessUnit());
        ncTypeCbu.setRevDate(Date.from(Instant.now()));
        ncTypeCbu.setTypeRev(1L);
        return ncTypeCbu;
    }

    private List<NcType> getNcTypesImportedInMbuBu() {
        session = sessionFactory.openSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT\n" +
                "nt.*\n" +
                "FROM\n" +
                "NC_TYPE nt\n" +
                "JOIN G_BUSINESS_UNIT gbu ON\n" +
                "nt.BUSINESS_UNIT = gbu.BUSINESS_UNIT\n" +
                "WHERE\n" +
                "gbu.BU_IS_MASTER_BU = 'T'\n" +
                "and gbu.R_STATUS = 'A'\n" +
                "and gbu.BUSINESS_UNIT_REV= (\n" +
                "    SELECT MAX(gbu2.BUSINESS_UNIT_REV)\n" +
                "    FROM G_BUSINESS_UNIT gbu2\n" +
                "    WHERE gbu2.BUSINESS_UNIT = gbu.BUSINESS_UNIT)\n"
                );
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.addEntity( NcType.class );

        List<NcType> ncTypeList = query.list();
        session.close();
        return ncTypeList;
    }

    private List<ChildBuResponseDTO> getChildBuHavingNcRecordOfMbuNcType(String parentBu, String ncType) {
        session = sessionFactory.openSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT\n" +
                "DISTINCT gbu.BUSINESS_UNIT, gbu.USE_EMAIL_FOR_NC\n" +
                "FROM\n" +
                "G_BUSINESS_UNIT gbu\n" +
                "JOIN NONCONFORM nc ON\n" +
                "nc.BUSINESS_UNIT = gbu.BUSINESS_UNIT\n" +
                "WHERE\n" +
                "gbu.PARENT_BU = :parentBu\n" +
                "AND gbu.BU_IS_MASTER_BU = 'F'\n" +
                "AND gbu.R_STATUS = 'A'\n" +
                "AND nc.NC_TYPE = :ncType\n" +
                "AND gbu.BUSINESS_UNIT_REV= (\n" +
                "    SELECT MAX(gbu2.BUSINESS_UNIT_REV)\n" +
                "    FROM G_BUSINESS_UNIT gbu2\n" +
                "    WHERE gbu2.BUSINESS_UNIT = gbu.BUSINESS_UNIT)\n" +
                "AND NOT EXISTS (\n" +
                "        SELECT 1 \n" +
                "        FROM NC_TYPE nt \n" +
                "        WHERE nt.BUSINESS_UNIT = gbu.BUSINESS_UNIT \n" +
                "          AND nt.TYPE_CODE= nc.NC_TYPE\n" +
                "    )\n" +
                "AND NOT EXISTS (\n" +
                "        SELECT 1 \n" +
                "        FROM NC_TYPE_HIST nth \n" +
                "        WHERE nth.BUSINESS_UNIT = gbu.BUSINESS_UNIT \n" +
                "          AND nth.TYPE_CODE = nc.NC_TYPE\n" +
                "    )\n");

        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter("parentBu", parentBu );
        query.setParameter("ncType", ncType );
        List<Object[]> queryResult = query.list();
        List<ChildBuResponseDTO> childBuList = new ArrayList();
        for (Object[] element : queryResult) {
            ChildBuResponseDTO record = new ChildBuResponseDTO(element);
            childBuList.add(record);
        }
        session.close();
        return childBuList;
    }

    public Boolean saveObjects(List<? extends Object> objects){
        if (ListUtils.isListNullOrEmpty(objects)) {
            return true;
        }
        Transaction tx = null;
        Boolean isSuccess = false;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (Object object: objects) {
                session.save(object);
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return isSuccess;
    }

    public Boolean deleteMbuNcTypes(List<NcType> ncTypesToDelete){
        if (ListUtils.isListNullOrEmpty(ncTypesToDelete)) {
            return true;
        }
        Transaction tx = null;
        Boolean isSuccess = false;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (NcType ncType: ncTypesToDelete) {
                session.delete(ncType);
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return isSuccess;
    }

    public void deleteNcTypeRelationsWithSecGrp(List<NcType> deletedNcTypes) {
        if (ListUtils.isListNullOrEmpty(deletedNcTypes)) {
            return;
        }
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            for (NcType ncType: deletedNcTypes) {
                List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
                conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "ncType", ncType.getTypeCode()));
                conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", ncType.getBusinessUnit()));
                BaseDAO baseDAO = new BaseDAO();
                List<GSecToNcType> relations = baseDAO.queryList(GSecToNcType.class, conditions, session);
                if (relations != null && !relations.isEmpty()) {
                    for (GSecToNcType record: relations) {
                        session.delete(record);
                    }
                }
            }

            tx.commit();
        } catch (Exception ex) {
            if (tx != null) {
                tx.rollback();
            }
            ex.printStackTrace();
        } finally {
            session.close();
        }
    }

    public List<NcTypeHist> getNcTypeHistData(String ncType, String businessUnit) {
        Session session = sessionFactory.openSession();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "typeCode", ncType));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        BaseDAO baseDAO = new BaseDAO();
        List<NcTypeHist> result = baseDAO.queryList(NcTypeHist.class, conditions, session);
        session.close();
        return result;
    }
}
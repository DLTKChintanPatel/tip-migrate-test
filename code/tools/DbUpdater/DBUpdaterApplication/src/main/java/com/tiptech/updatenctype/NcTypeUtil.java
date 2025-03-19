package com.tiptech.updatenctype;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeExt;
import com.tiptech.tipqadatamodel.domain.NcTypeExtHist;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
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


public class NcTypeUtil {

    private SessionFactory sessionFactory;
    private Session session;

    public void migrateNcTypesFromMbuBu(ConnectionSettings connectionSettings) {
        sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
        session = sessionFactory.openSession();
        List<NcType> ncTypesInMbuBu = getNcTypesImportedInMbuBu();
        List<NcType> ncTypesToCreate = new ArrayList<>();

        for (NcType ncType: ncTypesInMbuBu) {
            NcTypeExtDTO ncTypeExtDTO = new NcTypeExtDTO();
            String[] propertiesToIgnore = new String[]{"ncTypePk"};
            BeanUtils.copyProperties(ncType, ncTypeExtDTO, propertiesToIgnore);
            List<GBusinessUnit> childBuList = getChildBuHavingNcRecordOfMbuNcType( ncType.getBusinessUnit(), ncType.getTypeCode());
            for (GBusinessUnit childBu: childBuList) {
                NcType ncTypeForCbu = getNewNcTypeForChildBu(childBu, ncTypeExtDTO);
                updateNcTypeExt(ncType.getNcTypeExt(), ncTypeExtDTO);
                ncTypesToCreate.add(ncTypeForCbu);
            }
        }
        saveObjects(ncTypesToCreate, connectionSettings);
        updateHistTables(ncTypesToCreate, connectionSettings);
        session.getTransaction().commit();
        session.close();
        sessionFactory.close();
    }

    private void updateNcTypeExt(NcTypeExt ncTypeExtForCbu, NcTypeExtDTO ncTypeExtDTO) {
        String[] propertiesToIgnore = new String[]{"ncTypePk"};
        NcTypeExt ncExt = new NcTypeExt();
        ncTypeForCbu.setNcTypeExt(ncExt);
        ncExt.setNcType(ncTypeExtForCbu);
        BeanUtils.copyProperties(ncTypeExtDTO, ncExt, propertiesToIgnore);
    }

    private void updateHistTables(List<NcType> ncTypesToCreate, ConnectionSettings connectionSettings) {
        List<NcTypeHist> ncTypeHistToCreate = new ArrayList<>();
        for (NcType ncType: ncTypesToCreate) {
            NcTypeExt ncExt = ncType.getNcTypeExt();
            NcTypeHist ncTypeHist = new NcTypeHist();
            BeanUtils.copyProperties(ncType, ncTypeHist);

            NcTypeExtHist ncTypeExtHist = new NcTypeExtHist();
            BeanUtils.copyProperties(ncExt, ncTypeExtHist);
            ncTypeExtHist.setTypeRev(ncTypeHist.getTypeRev());

            ncTypeExtHist.setNcTypeHist(ncTypeHist);
            ncTypeHist.setNcTypeExtHist(ncTypeExtHist);

            ncTypeHistToCreate.add(ncTypeHist);
        }
        saveObjects(ncTypeHistToCreate, connectionSettings);
    }

    private NcType getNewNcTypeForChildBu(GBusinessUnit childBu, NcTypeExtDTO ncTypeDTO) {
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

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT\n" +
                "nt.*\n" +
                "FROM\n" +
                "NC_TYPE nt\n" +
                "JOIN G_BUSINESS_UNIT gbu ON\n" +
                "nt.BUSINESS_UNIT = gbu.BUSINESS_UNIT\n" +
                "WHERE\n" +
                "gbu.BU_IS_MASTER_BU = 'T'\n" +
                "and gbu.R_STATUS = 'A'");
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.addEntity( NcType.class );

        List<NcType> ncTypeList = query.list();
        return ncTypeList;
    }

    private List<GBusinessUnit> getChildBuHavingNcRecordOfMbuNcType(String parentBu, String ncType) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT\n" +
                    "gbu.*\n" +
                "FROM\n" +
                    "G_BUSINESS_UNIT gbu\n" +
                "JOIN NONCONFORM nc ON\n" +
                    "nc.BUSINESS_UNIT = gbu.BUSINESS_UNIT\n" +
                "WHERE\n" +
                    "gbu.PARENT_BU = :parentBu\n" +
                    "AND gbu.BU_IS_MASTER_BU = 'F'\n" +
                    "AND gbu.R_STATUS = 'A'\n" +
                    "AND nc.NC_TYPE = :ncType\n" +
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
        query.addEntity( GBusinessUnit.class );

        List<GBusinessUnit> childBuList = query.getResultList();
        return childBuList;
    }

    public Boolean saveObjects(List<? extends Object> objects, ConnectionSettings connectionSettings){
        Transaction tx = null;
        Boolean isSuccess = false;
        try {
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
            session.close();
            sessionFactory.close();
        }
        return isSuccess;
    }
}

package com.tiptech.updatenctype;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeExt;
import com.tiptech.tipqadatamodel.domain.NcTypeExtHist;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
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
        List<NcType> ncTypesInMbuBu = getNcTypesImportedInMbuBu();
        List<NcType> ncTypesToCreate = new ArrayList<>();

        for (NcType ncType: ncTypesInMbuBu) {
            NcTypeExtDTO ncTypeExtDTO = new NcTypeExtDTO();
            String[] propertiesToIgnore = new String[]{"ncTypePk"};
            BeanUtils.copyProperties(ncType, ncTypeExtDTO, propertiesToIgnore);
            List<GBusinessUnit> childBuList = getChildBuHavingNcRecordOfMbuNcType( ncType.getBusinessUnit(), ncType.getTypeCode());
            for (GBusinessUnit childBu: childBuList) {
                NcType ncTypeForCbu = getNewNcTypeForChildBu(childBu, ncTypeExtDTO);
                updateNcTypeExt(ncType, ncTypeForCbu);
                ncTypesToCreate.add(ncTypeForCbu);
            }
        }
        saveObjects(ncTypesToCreate);
        updateHistTables(ncTypesToCreate);
        deleteNcTypesAndUpdateHist(ncTypesInMbuBu);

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

    private void updateHistTables(List<NcType> ncTypesToCreate) {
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
        saveObjects(ncTypeHistToCreate);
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
                "and gbu.R_STATUS = 'A'");
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.addEntity( NcType.class );

        List<NcType> ncTypeList = query.list();
        session.close();
        return ncTypeList;
    }

    private List<GBusinessUnit> getChildBuHavingNcRecordOfMbuNcType(String parentBu, String ncType) {
        session = sessionFactory.openSession();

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
        session.close();
        return childBuList;
    }

    public Boolean saveObjects(List<? extends Object> objects){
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

    public Boolean deleteNcTypesAndUpdateHist(List<NcType> ncTypesToDelete){
        Transaction tx = null;
        Boolean isSuccess = false;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (NcType ncType: ncTypesToDelete) {
                NcTypeHist hist = new NcTypeHist();
                PropertyHelper.copyProperties(ncType, hist);
                hist.setWhoModified("System");
                hist.setRevDate(Date.from(Instant.now()));
                hist.setTypeRev(ncType.getTypeRev() + 1);
                NcTypeExt ext = ncType.getNcTypeExt();
                if (ext != null) {
                    NcTypeExtHist extHist = new NcTypeExtHist();
                    PropertyHelper.copyProperties(ext, extHist);
                    extHist.setTypeRev(hist.getTypeRev());

                    extHist.setNcTypeHist(hist);
                    hist.setNcTypeExtHist(extHist);
                }
                session.save(hist);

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
}
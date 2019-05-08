// LINT_TAG 39B984FA726FBDA92AB9538CDB5F49FDF003A4B03F6311C2CB7EE2244B0906EA
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ServiceRegistry;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Date;
import java.util.Objects;

/**
 * @author touhid
 */
@Service
@Transactional
public class ServiceRegistryDAO {
    private static long contextStartsAt;
    private final SessionFactory sessionFactory;

    @Autowired
    public ServiceRegistryDAO(SessionFactory sessionFactory) {
        contextStartsAt = new Date().getTime();
        this.sessionFactory = sessionFactory;
    }

    public long register(String ip, int port) {
        long time;
        long generatedId;
        ServiceRegistry entity;
        Session session;

        time = contextStartsAt;
        generatedId = new BigDecimal(time + ip.replaceAll("[.]", "") + port).longValue();

        entity = new ServiceRegistry();
        entity.setId(generatedId);
        entity.setIpAddress(ip);
        entity.setPortAddress(port);
        entity.setCreatedAt(time);
        entity.setUpdatedAt(0L);

        session = sessionFactory.getCurrentSession();
        session.save(entity);

        return entity.getId();
    }

    public long renew(long id) {
        Session session;
        ServiceRegistry entity;
        long time;

        session = sessionFactory.getCurrentSession();
        entity = session.get(ServiceRegistry.class, id);

        if (Objects.isNull(entity)) {
            return 0L;
        }

        time = new Date().getTime();
        entity.setUpdatedAt(time);
        session.update(entity);

        return time;
    }
}

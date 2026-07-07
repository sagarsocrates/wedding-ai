package com.sagarsocrates.weddingai.rsvp.entity;

import java.time.Instant;

import com.sagarsocrates.weddingai.common.entity.BaseEntity;
import com.sagarsocrates.weddingai.common.enums.RsvpStatus;
import com.sagarsocrates.weddingai.invitation.entity.Invitation;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "rsvps")
public class Rsvp extends BaseEntity {

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "invitation_id", nullable = false, unique = true)
    private Invitation invitation;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RsvpStatus status;

    @Column(nullable = false)
    private Integer guestCount;

    @Lob
    private String message;

    @Column(nullable = false)
    private Instant respondedAt;
}
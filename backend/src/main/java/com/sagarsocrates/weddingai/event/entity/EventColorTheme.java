package com.sagarsocrates.weddingai.event.entity;

import com.sagarsocrates.weddingai.common.entity.BaseEntitiy;
import com.sagarsocrates.weddingai.common.enums.GuestSide;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "event_color_themes")
public class EventColorTheme extends BaseEntitiy {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private GuestSide guestSide;

    @Column(nullable = false)
    private String primaryColor;

    private String secondaryColor;

    private String accentColor;

    @Lob
    private String recommendation;
}
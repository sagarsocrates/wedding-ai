package com.sagarsocrates.weddingai.user.entity;

import java.util.HashSet;
import java.util.Set;

import com.sagarsocrates.weddingai.common.entity.BaseEntity;
import com.sagarsocrates.weddingai.wedding.entity.Wedding;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "users")
public class User extends BaseEntity {

	@Column(nullable = false)
	private String name;

	@Column(nullable = false, unique = true)
	private String email;

	@OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
	private Set<Wedding> weddings = new HashSet<>();
}

'use client'

import Link from 'next/link'
import { type FC } from 'react'

import { HStack, Icon } from '@/shared/ui'

import { headerNav, useBurgerMenu } from '../../../lib'
import { BurgerButton } from '../BurgerButton/BurgerButton'
import styles from './Header.module.scss'

export const Header: FC = () => {
  const { opened, handleBurgerClick } = useBurgerMenu()

  return (
    <header className={styles.container}>
      <Icon name="logo" />
      <HStack className={styles.content}>
        <nav>
          <ul className={styles.list}>
            {
              headerNav.map((item) => (
                <li key={item.to ?? item.href}>
                  <Link className={styles.link} href={item.to ?? item.href}>
                    {item.label}
                  </Link>
                </li>
              ))
            }
          </ul>
        </nav>
        <BurgerButton opened={opened} handleClick={handleBurgerClick} />
      </HStack>

    </header>
  )
}

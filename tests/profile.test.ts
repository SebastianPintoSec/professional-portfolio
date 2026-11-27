import assert from 'node:assert/strict'
import test from 'node:test'
import { profile } from '../src/data/profile.ts'

test('profile exposes only verified headline metrics', () => {
  assert.deepEqual(
    profile.metrics.map(({ value }) => value),
    ['10+', '50+', '20+', 'Hasta 15'],
  )
})

test('public project links use the official GitHub account', () => {
  const publicProjects = profile.projects.filter(
    (project): project is typeof project & { url: string } => typeof project.url === 'string',
  )

  assert.equal(publicProjects.length, 3)
  for (const project of publicProjects) {
    assert.match(project.url, /^https:\/\/github\.com\/SebastianPintoSec\//)
  }
})

test('public contact exposes only the owner-authorized email and phone', () => {
  assert.deepEqual(profile.contact, {
    email: 'pinto.diaz.sebastian@gmail.com',
    phone: '+56982874767',
    phoneDisplay: '+56 9 8287 4767',
  })
  assert.equal('cv' in profile, false)
})

test('editorial portfolio includes the verified professional record', () => {
  assert.equal(profile.experience.length, 5)
  assert.equal(profile.fieldContexts.length, 4)
  assert.equal(profile.competencies.length, 5)
  assert.equal(profile.education.length, 3)
})

test('public images are sanitized WebP copies under the project base', () => {
  assert.equal(profile.fieldImages.length, 4)
  for (const image of profile.fieldImages) {
    assert.match(image.src, /^\/professional-portfolio\/images\/.+\.webp$/)
    assert.ok(image.alt.length > 0)
  }
})

"use client";

import { useCallback, useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import * as enrollmentsClient from "../enrollments/client";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
import { useEnrollmentsStore } from "../store/enrollmentsStore";
import { useAccountContext } from "../account/AccountContext";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const updateCourse = useCoursesStore((state) => state.updateCourse);
  const deleteCourse = useCoursesStore((state) => state.deleteCourse);
  const [course, setCourse] = useState<Course>(emptyCourse);

  const { currentUser } = useAccountContext();
  const enrollments = useEnrollmentsStore((state) => state.enrollments);
  const setEnrollments = useEnrollmentsStore((state) => state.setEnrollments);
  const enroll = useEnrollmentsStore((state) => state.enroll);
  const unenroll = useEnrollmentsStore((state) => state.unenroll);
  const [showAll, setShowAll] = useState(false);
  const [showAllCourses, setShowAllCourses] = useState(false);

  const isEnrolled = (courseId: string) =>
    !!currentUser &&
    enrollments.some(
      (e) => e.user === currentUser._id && e.course === courseId,
    );

  const loadEnrollments = useCallback(async () => {
    if (!currentUser) return;
    setEnrollments(await enrollmentsClient.findEnrollmentsForUser(currentUser._id));
  }, [currentUser, setEnrollments]);

  const loadCourses = useCallback(async () => {
    if (!currentUser || showAll || showAllCourses) {
      setCourses(await client.fetchAllCourses());
      return;
    }
    setCourses(await client.findMyCourses());
  }, [currentUser, showAll, showAllCourses, setCourses]);

  const onAddCourse = async () => {
    const newCourse = await client.createCourse(course);
    addCourse(newCourse);
    await loadEnrollments();
  };

  const onEnroll = async (courseId: string) => {
    if (!currentUser) return;
    await enrollmentsClient.enrollIntoCourse(currentUser._id, courseId);
    enroll(currentUser._id, courseId);
    await loadCourses();
  };

  const onUnenroll = async (courseId: string) => {
    if (!currentUser) return;
    await enrollmentsClient.unenrollFromCourse(currentUser._id, courseId);
    unenroll(currentUser._id, courseId);
    await loadCourses();
  };

  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    deleteCourse(courseId);
  };

  const onUpdateCourse = async () => {
    const saved = await client.updateCourse(course);
    updateCourse(saved);
  };

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  useEffect(() => {
    loadEnrollments();
  }, [loadEnrollments]);

  return (
    <div id="wd-dashboard">
      <div className="flex items-center justify-between">
        <h1 id="wd-dashboard-title">Dashboard</h1>
        {currentUser && (
          <div className="flex gap-2">
            <button
              type="button"
              id="wd-enrollments-click"
              className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
              onClick={() => setShowAll(!showAll)}
            >
              Enrollments
            </button>
            <button
              type="button"
              id="wd-enrollments-toggle"
              className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium"
              onClick={() => setShowAllCourses(!showAllCourses)}
            >
              {showAllCourses ? "My Courses" : "All Courses"}
            </button>
          </div>
        )}
      </div>
      <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>
      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <input
        type="date"
        className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.startDate}
        onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
        id="wd-course-start-date"
      />
      <textarea
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) =>
          setCourse({ ...course, description: e.target.value })
        }
        id="wd-course-description"
      />
      <input
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.number}
        onChange={(e) => setCourse({ ...course, number: e.target.value })}
        id="wd-course-number"
      />
      <hr />
      <h2 id="wd-dashboard-published">
        Published Courses ({courses.length})
      </h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {courses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            onEdit={() => setCourse(c)}
            onDelete={() => onDeleteCourse(c._id)}
            showEnrollment={!!currentUser}
            enrolled={isEnrolled(c._id)}
            onToggleEnrollment={() => {
              if (isEnrolled(c._id)) {
                onUnenroll(c._id);
              } else {
                onEnroll(c._id);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}
import { getLandingPageConfig } from "@/lib/landing-page-config";
import React from "react";
import { Button } from "@nextui-org/react";
import FacultyProfile from "./FacultyProfile";
import FacultyProfile2 from "./pgteam";
import styles from "./FacultyProfile.module.css";
import ContactCard from "./ContactCard";

export default async function StaffTeam() {
  const { staff: data } = await getLandingPageConfig();
  return (
    <div className="flex flex-col gap-[35px]">
      <div className="questitle pt-8 pb-3">CAMC staff</div>
      <ContactCard info={data} />
      <div className="questitle">placement team</div>
      <div className="header3" style={{ textAlign: "center" }}>undergraduate</div>

      <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>
          Computer Science and Engineering
        </div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[0].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
      <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>Electrical Engineering</div>
      </Button>
     <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[1].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
      <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>Civil Engineering</div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[2].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
      <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>
          Mechanical Engineering
        </div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[3].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
      <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>Metallurgical Engineering and Materials Science</div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[4].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
       <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>Chemical Engineering</div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[5].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
      <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>Mathematics and Computing</div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[6].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
       <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>Engineering Physics</div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[7].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
       <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>Space Science and Engineering</div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[8].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
      <Button color="danger" variant="light" size="lg">
        <div className={`para my-3 text-wrap`}>Non-Core</div>
      </Button>
      <div className="flex flex-wrap justify-center gap-12">
        {data.teamug[9].map((member: any, index: number) => (
          <FacultyProfile key={index} {...member} />
        ))}
      </div>
      <div className="header3" style={{ textAlign: "center" }}>postgraduate</div>
      <div className={styles.cardContainer}>
        {data.teampg.map((item: any, index: number) => (
          <FacultyProfile2 key={index} {...item} />
        ))}
      </div>
    </div>
  );
}
